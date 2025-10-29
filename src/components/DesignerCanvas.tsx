import { useState, useEffect, useRef } from "react";
import {
  Stage,
  Layer,
  Image as KonvaImage,
  Rect,
  Text,
  Transformer,
} from "react-konva";
import useImage from "use-image";
import Konva from "konva";

type TextItem = {
  id: string;
  text: string;
  x: number;
  y: number;
  font: string;
  fontSize: number;
  color: string;
  scale: number;
  rotation?: number;
};

type DesignerCanvasProps = {
  zoom?: number;
  view?: "front" | "back" | "sleeveLeft" | "sleeveRight";
  addTextTrigger?: number;
  lastTextData?: { text: string; font: string };
  onSelectText?: (t: TextItem | null) => void;
  styleUpdates?: Partial<TextItem> | null;
};

export function DesignerCanvas({
  zoom = 1,
  view = "front",
  addTextTrigger,
  lastTextData,
  onSelectText,
  styleUpdates,
}: DesignerCanvasProps) {
  const stageRef = useRef<Konva.Stage>(null);
  const transformerRef = useRef<Konva.Transformer>(null);

  // 🖼️ Shirt images
  const [front] = useImage("/src/assets/front.png");
  const [back] = useImage("/src/assets/back.png");
  const [sleeveLeft] = useImage("/src/assets/left.png");
  const [sleeveRight] = useImage("/src/assets/right.png");

  const currentImage =
    view === "back"
      ? back
      : view === "sleeveLeft"
      ? sleeveLeft
      : view === "sleeveRight"
      ? sleeveRight
      : front;

  const printableAreas = {
    front: { x: 200, y: 200, width: 200, height: 240 },
    back: { x: 200, y: 200, width: 200, height: 240 },
    sleeveLeft: { x: 280, y: 340, width: 140, height: 160 },
    sleeveRight: { x: 170, y: 340, width: 140, height: 160 },
  };
  const area = printableAreas[view];

  const stageWidth = 600;
  const stageHeight = 600;
  const stageX = stageWidth / 2 - (stageWidth / 2) * zoom;
  const stageY = stageHeight / 2 - (stageHeight / 2) * zoom;

  const [texts, setTexts] = useState<TextItem[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // ➕ Add text
  useEffect(() => {
    if (addTextTrigger && lastTextData) {
      const newText: TextItem = {
        id: `text-${Date.now()}`,
        text: lastTextData.text || "",
        x: area.x + 50,
        y: area.y + 80,
        font: lastTextData.font || "Arial",
        fontSize: 28,
        color: "#111",
        scale: 1,
      };
      setTexts((prev) => [...prev, newText]);
      setSelectedId(newText.id);
      onSelectText?.(newText);
    }
  }, [addTextTrigger]);

  // 🎨 Apply live style updates
  useEffect(() => {
    if (styleUpdates && selectedId) {
      setTexts((prev) =>
        prev.map((t) => (t.id === selectedId ? { ...t, ...styleUpdates } : t))
      );
    }
  }, [styleUpdates, selectedId]);

  const getNodeById = (id: string) =>
    stageRef.current?.findOne(`#${id}`) as Konva.Text;

  // 🎯 Handle selection
  const handleSelect = (id: string | null) => {
    setSelectedId(id);
    const transformer = transformerRef.current;
    const stage = stageRef.current;

    if (!transformer || !stage) return;

    if (id) {
      const node = getNodeById(id);
      if (node) {
        transformer.nodes([node]);
        transformer.getLayer()?.batchDraw();
        const found = texts.find((t) => t.id === id) || null;
        onSelectText?.(found);
      }
    } else {
      transformer.nodes([]);
      transformer.getLayer()?.batchDraw();
      onSelectText?.(null);
    }
  };

  // ❌ Delete with keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Delete" && selectedId) {
        setTexts((prev) => prev.filter((t) => t.id !== selectedId));
        handleSelect(null);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedId]);

  // ✏️ Inline Editing (HTML overlay)
  const handleDblClick = (t: TextItem) => {
    const stage = stageRef.current;
    if (!stage) return;

    const textNode = stage.findOne(`#${t.id}`) as Konva.Text;
    const absPos = textNode.getAbsolutePosition(stage);

    const areaPosition = {
      x: absPos.x + stage.container().offsetLeft,
      y: absPos.y + stage.container().offsetTop,
    };

    const textarea = document.createElement("textarea");
    textarea.value = t.text;
    textarea.style.position = "absolute";
    textarea.style.top = `${areaPosition.y}px`;
    textarea.style.left = `${areaPosition.x}px`;
    textarea.style.width = `${textNode.width() + 20}px`;
    textarea.style.height = `${textNode.height() + 10}px`;
    textarea.style.fontSize = `${t.fontSize}px`;
    textarea.style.fontFamily = t.font;
    textarea.style.color = t.color;
    textarea.style.border = "1px solid #ccc";
    textarea.style.padding = "2px 4px";
    textarea.style.background = "#fff";
    textarea.style.outline = "none";
    textarea.style.zIndex = "1000";
    textarea.style.resize = "none";
    textarea.style.lineHeight = "1.2";
    textarea.style.overflow = "hidden";

    document.body.appendChild(textarea);
    textarea.focus();

    const removeTextarea = () => {
      const newText = textarea.value.trim();
      if (newText !== "") {
        setTexts((prev) =>
          prev.map((txt) => (txt.id === t.id ? { ...txt, text: newText } : txt))
        );
      }
      document.body.removeChild(textarea);
    };

    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        removeTextarea();
      }
    });
    textarea.addEventListener("blur", removeTextarea);
  };

  return (
    <div className='flex items-center justify-center w-full h-full bg-[#f7f7f3] relative'>
      <Stage
        ref={stageRef}
        width={stageWidth}
        height={stageHeight}
        scaleX={zoom}
        scaleY={zoom}
        x={stageX}
        y={stageY}
        className='rounded-md border border-gray-200 shadow-inner bg-[#f7f7f3]'
        onMouseDown={(e) => {
          if (e.target === e.target.getStage()) handleSelect(null);
        }}
      >
        <Layer>
          <KonvaImage image={currentImage} x={50} y={30} width={500} />

          <Rect
            x={area.x}
            y={area.y}
            width={area.width}
            height={area.height}
            stroke='#555'
            dash={[6, 6]}
            cornerRadius={4}
          />

          {/* Texts */}
          {texts.map((t) => (
            <Text
              key={t.id}
              id={t.id}
              text={t.text}
              x={t.x}
              y={t.y}
              fontSize={t.fontSize}
              fill={t.color}
              fontFamily={t.font}
              scaleX={t.scale}
              scaleY={t.scale}
              rotation={t.rotation || 0}
              draggable
              onClick={() => handleSelect(t.id)}
              onTap={() => handleSelect(t.id)}
              onDblClick={() => handleDblClick(t)}
              onDragEnd={(e) => {
                const { x, y } = e.target.position();
                setTexts((prev) =>
                  prev.map((txt) => (txt.id === t.id ? { ...txt, x, y } : txt))
                );
              }}
            />
          ))}

          {/* 🧩 Konva Transformer */}
          <Transformer
            ref={transformerRef}
            rotateEnabled
            enabledAnchors={[
              "top-left",
              "top-right",
              "bottom-left",
              "bottom-right",
            ]}
            boundBoxFunc={(oldBox, newBox) => {
              if (newBox.width < 20 || newBox.height < 10) return oldBox;
              return newBox;
            }}
          />
        </Layer>
      </Stage>
    </div>
  );
}
