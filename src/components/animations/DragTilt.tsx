import { useRef } from "react";
import type { ReactNode, PointerEvent } from "react";
import gsap from "gsap";
import "./DragTilt.css";

interface DragTiltProps {
    children: ReactNode;
    maxTilt?: number;
}

export default function DragTilt({
    children,
    maxTilt = 15,
}: DragTiltProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const dragging = useRef(false);
    const startX = useRef(0);
    const startY = useRef(0);

    const reducedMotion = () =>
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    const handlePointerDown = (
        event: PointerEvent<HTMLDivElement>
    ) => {
        if (
            reducedMotion() ||
            event.pointerType === "touch" ||
            event.button !== 0 ||
            !cardRef.current
        ) {
            return;
        }

        if (
            event.target instanceof Element &&
            event.target.closest("a, button, input")
        ) {
            return;
        }

        dragging.current = true;

        startX.current = event.clientX;
        startY.current = event.clientY;

        event.currentTarget.setPointerCapture(
            event.pointerId
        );

        gsap.killTweensOf(cardRef.current);

        cardRef.current.classList.add("is-dragging");

        gsap.to(cardRef.current, {
            scale: 1.025,
            duration: 0.25,
            ease: "power2.out",
        });
    };

    const handlePointerMove = (
        event: PointerEvent<HTMLDivElement>
    ) => {
        if (!dragging.current || !cardRef.current) {
            return;
        }

        const deltaX = event.clientX - startX.current;
        const deltaY = event.clientY - startY.current;

        const rotateY = gsap.utils.clamp(
            -maxTilt,
            maxTilt,
            deltaX * 0.18
        );

        const rotateX = gsap.utils.clamp(
            -maxTilt,
            maxTilt,
            -deltaY * 0.18
        );

        gsap.to(cardRef.current, {
            rotateX,
            rotateY,
            x: deltaX * 0.08,
            y: deltaY * 0.08,
            duration: 0.25,
            ease: "power2.out",
            overwrite: "auto",
        });
    };

    const resetCard = () => {
        if (!dragging.current || !cardRef.current) {
            return;
        }

        dragging.current = false;

        cardRef.current.classList.remove("is-dragging");

        gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "elastic.out(1, 0.5)",
            overwrite: true,
        });
    };

    return (
        <div className="drag-tilt-wrapper">
            <div
                ref={cardRef}
                className="drag-tilt-card"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={resetCard}
                onPointerCancel={resetCard}
                onLostPointerCapture={resetCard}
                onDragStart={(event) =>
                    event.preventDefault()
                }
            >
                {children}
            </div>
        </div>
    );
}
