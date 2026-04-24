import React, { useEffect, useRef, useState } from "react";
import { fabric } from "fabric";
import { BsDownload } from "react-icons/bs"; // Optional, for icon
import "./CanvasPreview.scss";

const CanvasPreview = ({ designJson, productDetails }) => {
  const canvasDomRefs = {
    front: useRef(null),
    back: useRef(null),
    left: useRef(null),
    right: useRef(null),
  };

  const canvasRefs = useRef({
    front: null,
    back: null,
    left: null,
    right: null,
  });

  const [positions, setPositions] = useState({
    front: "./ttest/frontt.png",
    back: "./ttest/backt.png",
    left: "./ttest/leftt.png",
    right: "./ttest/rightt.png",
  });

  const CDN_BASE = "https://cdn.ssactivewear.com/";

  const getImage = (path) => (path ? `${CDN_BASE}${path}` : null);

  useEffect(() => {
    if (!productDetails) return;
    console.log(productDetails);

    setPositions({
      front:
        getImage(productDetails.colorFrontImage) ||
        getImage(productDetails.colorOnModelFrontImage) ||
        "./ttest/frontt.png",
      back:
        getImage(productDetails.colorBackImage) ||
        getImage(productDetails.colorOnModelBackImage) ||
        "./ttest/backt.png",
      right:
        getImage(productDetails.colorSideImage) ||
        getImage(productDetails.colorOnModelSideImage) ||
        "./ttest/rightt.png",
      left:
        getImage(productDetails.colorDirectSideImage) || "./ttest/leftt.png",
    });
  }, [productDetails]);

  const initializeCanvas = (side) => {
    const canvasEl = canvasDomRefs[side].current;
    if (!canvasEl) return;

    const isSide = side === "left" || side === "right";
    const width = isSide ? 100 : 170;
    const height = isSide ? 100 : 320;

    const canvas = new fabric.Canvas(canvasEl, {
      width,
      height,
      preserveObjectStacking: true,
      selection: false,
    });

    canvasRefs.current[side] = canvas;
  };

  const handleDownload = (side) => {
    const canvas = canvasRefs.current[side];
    if (!canvas) return;

    try {
      const dataURL = canvas.toDataURL({
        format: "png",
        quality: 1,
        multiplier: 2,
      });

      const link = document.createElement("a");
      link.href = dataURL;
      link.download = `design-${side}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      alert("Export failed. Check if images are blocked by CORS.");
      console.error(err);
    }
  };

  useEffect(() => {
    ["front", "back", "left", "right"].forEach((side) => {
      initializeCanvas(side);
    });

    if (designJson) {
      try {
        const parsed =
          typeof designJson === "string" ? JSON.parse(designJson) : designJson;
        Object.entries(parsed).forEach(([side, sideJson]) => {
          const canvas = canvasRefs.current[side];
          if (canvas && sideJson) {
            canvas.loadFromJSON(sideJson, () => {
              canvas.getObjects().forEach((obj) => {
                if (obj.type === "image") {
                  obj.set({ crossOrigin: "anonymous" });
                }
                obj.selectable = false;
                obj.evented = false;
              });
              canvas.renderAll();
            });
          }
        });
      } catch (err) {
        console.error("Error parsing design JSON:", err);
      }
    }

    return () => {
      Object.values(canvasRefs.current).forEach((canvas) => {
        if (canvas?.dispose) canvas.dispose();
      });
    };
  }, [designJson]);

  return (
    <div className="design-image-list">
      {["front", "back", "left", "right"].map((side) => {
        const isSide = side === "left" || side === "right";
        const width = isSide ? 100 : 170;
        const height = isSide ? 100 : 320;

        return (
          <div key={side} className="image-container">
            <div className="head">
              <h2>{side} </h2>

              <span className="dowload-btn">
                <BsDownload onClick={() => handleDownload(side)} />
              </span>
            </div>

            <img
              src={positions[side]}
              alt={`${side} view`}
              style={{
                height: "465px",
                objectFit: "cover",
                display: "block",
              }}
            />
            <div className="image-edit-area-position" style={{ width, height }}>
              <canvas
                ref={canvasDomRefs[side]}
                width={width}
                height={height}
                className="canvas-container"
                style={{ pointerEvents: "none" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CanvasPreview;
