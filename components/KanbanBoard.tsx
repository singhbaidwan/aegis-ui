"use client"

import React, { useState } from "react";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { SortableItem } from "./SortableItem"; // you will create this small wrapper

// -----------------------------
// React 19 Compatible Kanban Board
// Uses: @dnd-kit/core + @dnd-kit/sortable
// DOES NOT use react-beautiful-dnd (not supported in React 19)
// -----------------------------

const DEFAULT_COLUMNS = {
  backlog: {
    id: "backlog",
    title: "Backlog",
    cardIds: ["c1", "c2"],
  },
  inprogress: {
    id: "inprogress",
    title: "In Progress",
    cardIds: ["c3"],
  },
  done: {
    id: "done",
    title: "Done",
    cardIds: ["c4"],
  },
};

const DEFAULT_CARDS = {
  c1: { id: "c1", title: "Design UI" },
  c2: { id: "c2", title: "Write API" },
  c3: { id: "c3", title: "Integrate" },
  c4: { id: "c4", title: "Test feature" },
};

export default function KanbanBoard() {
  const [columns, setColumns] = useState(DEFAULT_COLUMNS);
  const [cards, setCards] = useState(DEFAULT_CARDS);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  function onDragStart(event) {
    setActiveId(event.active.id);
  }

  function onDragOver(event) {
    const { active, over } = event;
    if (!over) return;

    const activeColId = findColumnForCard(active.id);
    const overColId = findColumnForCard(over.id) || over.id;

    if (!activeColId || !overColId) return;

    if (activeColId !== overColId) {
      setColumns((prev) => {
        const activeCards = [...prev[activeColId].cardIds];
        const overCards = [...prev[overColId].cardIds];

        const activeIndex = activeCards.indexOf(active.id);
        activeCards.splice(activeIndex, 1);
        overCards.splice(0, 0, active.id);

        return {
          ...prev,
          [activeColId]: { ...prev[activeColId], cardIds: activeCards },
          [overColId]: { ...prev[overColId], cardIds: overCards },
        };
      });
    }
  }

  function onDragEnd(event) {
    const { active, over } = event;
    if (!over) {
      setActiveId(null);
      return;
    }

    const activeColId = findColumnForCard(active.id);
    const overColId = findColumnForCard(over.id) || over.id;

    if (!activeColId || !overColId) return;

    if (activeColId === overColId) {
      const colCards = [...columns[activeColId].cardIds];
      const oldIndex = colCards.indexOf(active.id);
      const newIndex = colCards.indexOf(over.id);
      setColumns((prev) => ({
        ...prev,
        [activeColId]: {
          ...prev[activeColId],
          cardIds: arrayMove(colCards, oldIndex, newIndex),
        },
      }));
    }

    setActiveId(null);
  }

  function findColumnForCard(cardId) {
    return Object.values(columns).find((col) => col.cardIds.includes(cardId))?.id;
  }

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">React 19 Kanban (Dnd-kit)</h1>

      <DndContext
        sensors={sensors}
        onDragStart={onDragStart}
        onDragOver={onDragOver}
        onDragEnd={onDragEnd}
        collisionDetection={closestCenter}
      >
        <div className="flex gap-4 overflow-x-auto pb-8">
          {Object.values(columns).map((col) => (
            <div
              key={col.id}
              className="w-72 bg-white shadow-sm rounded-lg border flex flex-col"
            >
              <div className="px-3 py-2 border-b font-semibold text-sm">{col.title}</div>

              <SortableContext
                items={col.cardIds}
                strategy={verticalListSortingStrategy}
              >
                <div className="p-3 space-y-3 min-h-[120px]">
                  {col.cardIds.map((cardId) => (
                    <SortableItem key={cardId} id={cardId}>
                      <div className="p-3 bg-white rounded-lg shadow border text-sm">
                        {cards[cardId].title}
                      </div>
                    </SortableItem>
                  ))}
                </div>
              </SortableContext>
            </div>
          ))}
        </div>

        <DragOverlay>
          {activeId ? (
            <div className="p-3 bg-white rounded-lg shadow border text-sm opacity-90">
              {cards[activeId].title}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </div>
  );
}
