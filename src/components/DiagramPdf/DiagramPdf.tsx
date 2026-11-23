import { Document, Page, View, Text, Svg, Rect, Line, Polygon, G, StyleSheet } from "@react-pdf/renderer";
import type { Diagram, Step } from "../../types/diagram.types.ts";
import {
    W, CX, BOX_W, SIDE_W, SIDE_IN_X, SIDE_OUT_X, CYAN, BLUE, BLACK,
    SIDE_TEXT, computeLayout, type TextStyle,
} from "../../utils/diagramLayout.ts";

const A4_W = 595.28;
const A4_H = 841.89;
const PAGE_PADDING = 30;
const HEADER_H = 50;

function Label({ lines, cx, cy, style, color }: { lines: string[]; cx: number; cy: number; style: TextStyle; color: string }) {
    const first = cy - ((lines.length - 1) * style.lineH) / 2 + style.size * 0.35;
    return (
        <>
            {lines.map((line, i) => (
                <Text
                    key={i}
                    x={cx}
                    y={first + i * style.lineH}
                    textAnchor="middle"
                    fill={color}
                    style={{ fontSize: style.size, fontFamily: style.bold ? "Helvetica-Bold" : "Helvetica" } as never}
                >
                    {line}
                </Text>
            ))}
        </>
    );
}

function Arrow({ x1, y1, x2, y2, color = BLACK }: { x1: number; y1: number; x2: number; y2: number; color?: string }) {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const len = 5;
    const spread = 0.45;
    const p1 = `${x2 - len * Math.cos(angle - spread)},${y2 - len * Math.sin(angle - spread)}`;
    const p2 = `${x2 - len * Math.cos(angle + spread)},${y2 - len * Math.sin(angle + spread)}`;
    return (
        <G>
            <Line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={0.8} />
            <Polygon points={`${x2},${y2} ${p1} ${p2}`} fill={color} />
        </G>
    );
}

function DiagramSvg({ steps, width, height }: { steps: Step[]; width: number; height: number }) {
    const { items, height: logicalH } = computeLayout(steps);
    const left = CX - BOX_W / 2;
    const right = CX + BOX_W / 2;

    return (
        <Svg width={width} height={height} viewBox={`0 0 ${W} ${logicalH}`}>
            {items.map((item, i) => {
                const isPrimary = item.step.kind === "primary";
                const centerY = item.y + item.h / 2;
                const next = items[i + 1];

                return (
                    <G key={item.step.id}>
                        <Rect
                            x={left}
                            y={item.y}
                            width={BOX_W}
                            height={item.h}
                            rx={isPrimary ? 6 : 0}
                            ry={isPrimary ? 6 : 0}
                            fill={isPrimary ? CYAN : "#FFFFFF"}
                            stroke={BLACK}
                            strokeWidth={isPrimary ? 1.5 : 0.8}
                        />
                        <Label lines={item.lines} cx={CX} cy={centerY} style={item.text} color={BLACK} />

                        {next && <Arrow x1={CX} y1={item.y + item.h} x2={CX} y2={next.y} />}

                        {item.inBox && (
                            <G>
                                <Rect
                                    x={SIDE_IN_X}
                                    y={item.inBox.y}
                                    width={SIDE_W}
                                    height={item.inBox.h}
                                    rx={5}
                                    ry={5}
                                    fill="#FFFFFF"
                                    stroke={BLACK}
                                    strokeWidth={0.8}
                                />
                                <Label lines={item.inBox.lines} cx={SIDE_IN_X + SIDE_W / 2} cy={centerY} style={SIDE_TEXT} color={BLACK} />
                                <Arrow x1={SIDE_IN_X + SIDE_W} y1={centerY} x2={left} y2={centerY} />
                            </G>
                        )}

                        {item.outBox && (
                            <G>
                                <Rect
                                    x={SIDE_OUT_X}
                                    y={item.outBox.y}
                                    width={SIDE_W}
                                    height={item.outBox.h}
                                    rx={5}
                                    ry={5}
                                    fill={BLUE}
                                    stroke={BLUE}
                                    strokeWidth={0.8}
                                />
                                <Label lines={item.outBox.lines} cx={SIDE_OUT_X + SIDE_W / 2} cy={centerY} style={SIDE_TEXT} color="#FFFFFF" />
                                <Arrow x1={right} y1={centerY} x2={SIDE_OUT_X} y2={centerY} color={BLUE} />
                            </G>
                        )}
                    </G>
                );
            })}
        </Svg>
    );
}

const styles = StyleSheet.create({
    page: { padding: PAGE_PADDING, fontFamily: "Helvetica" },
    header: { height: HEADER_H },
    title: { fontFamily: "Helvetica-Bold", fontSize: 14, marginBottom: 4 },
    description: { fontSize: 9 },
    body: { flexGrow: 1, alignItems: "center" },
    empty: { fontSize: 10, color: "#666666", marginTop: 40 },
});

export default function DiagramPdf({ data }: { data: Diagram }) {
    const { height: logicalH } = computeLayout(data.steps);

    const availW = A4_W - PAGE_PADDING * 2;
    const availH = A4_H - PAGE_PADDING * 2 - HEADER_H;
    const scale = Math.min(1, availW / W, availH / logicalH);

    return (
        <Document title={data.title || "Diagramme de fabrication"}>
            <Page size="A4" style={styles.page}>
                <View style={styles.header}>
                    <Text style={styles.title}>{data.title || "DIAGRAMME DE FABRICATION"}</Text>
                    {data.description ? <Text style={styles.description}>{data.description}</Text> : null}
                </View>
                <View style={styles.body}>
                    {data.steps.length === 0 ? (
                        <Text style={styles.empty}>Aucune étape.</Text>
                    ) : (
                        <DiagramSvg steps={data.steps} width={W * scale} height={logicalH * scale} />
                    )}
                </View>
            </Page>
        </Document>
    );
}
