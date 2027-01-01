"use client";

import { useSyncExternalStore } from "react";

import { longestName, shopKinds, type ShopKind } from "@/content/shop";

// What the visitor typed on the board. It lives in this tab only, and is sent to us
// only if they leave it in the contact form.
type Board = { name: string; kind: ShopKind; isLit: boolean };

const storageKey = "board";
const blank: Board = { name: "", kind: "cafe", isLit: false };

let board: Board | null = null;
const listeners = new Set<() => void>();

const read = (): Board => {
  if (board) return board;

  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
    board = {
      ...blank,
      ...(typeof saved?.name === "string" && {
        name: saved.name.slice(0, longestName),
      }),
      ...(Object.hasOwn(shopKinds, saved?.kind) && { kind: saved.kind }),
    };
  } catch {
    board = blank;
  }

  return board;
};

export const setBoard = (change: Partial<Board>) => {
  board = { ...read(), ...change };

  try {
    const { name, kind } = board;
    sessionStorage.setItem(storageKey, JSON.stringify({ name, kind }));
  } catch {
    // Private windows may refuse storage. The board still works on this page.
  }

  listeners.forEach((listener) => listener());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);

  return () => listeners.delete(listener);
};

export const useBoard = () =>
  useSyncExternalStore(subscribe, read, () => blank);
