import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';

const DEFAULT_PROPS = {
  text: {
    content: 'Text Block',
    fontSize: 16,
    fontWeight: 'normal',
    color: '#000000',
    textAlign: 'left',
    padding: 8,
  },
  heading: {
    content: 'Heading',
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
    textAlign: 'left',
    padding: 8,
  },
  button: {
    label: 'Click Me',
    backgroundColor: '#3b82f6',
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    borderRadius: 6,
    padding: 12,
    paddingX: 20,
  },
  image: {
    src: 'https://placehold.co/400x200',
    alt: 'Placeholder image',
    width: 400,
    height: 200,
    objectFit: 'cover',
    borderRadius: 0,
  },
  container: {
    backgroundColor: '#f3f4f6',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    minHeight: 100,
    direction: 'column',
    gap: 8,
    children: [],
  },
  divider: {
    color: '#e5e7eb',
    thickness: 1,
    marginY: 8,
  },
  spacer: {
    height: 32,
  },
  columns: {
    columns: 2,
    gap: 16,
    padding: 8,
    children: [[], []],
  },
};

const useLayoutStore = create((set, get) => ({
  elements: [],
  selectedId: null,
  history: [],
  historyIndex: -1,

  pushHistory: (elements) => {
    const { history, historyIndex } = get();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(JSON.parse(JSON.stringify(elements)));
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  addElement: (type, parentId = null, columnIndex = null) => {
    const newEl = {
      id: uuidv4(),
      type,
      props: JSON.parse(JSON.stringify(DEFAULT_PROPS[type] || {})),
    };

    set((state) => {
      let newElements;
      if (parentId) {
        newElements = addChildToParent(state.elements, parentId, newEl, columnIndex);
      } else {
        newElements = [...state.elements, newEl];
      }
      get().pushHistory(newElements);
      return { elements: newElements, selectedId: newEl.id };
    });
  },

  insertElement: (type, afterIndex) => {
    const newEl = {
      id: uuidv4(),
      type,
      props: JSON.parse(JSON.stringify(DEFAULT_PROPS[type] || {})),
    };

    set((state) => {
      const newElements = [...state.elements];
      newElements.splice(afterIndex + 1, 0, newEl);
      get().pushHistory(newElements);
      return { elements: newElements, selectedId: newEl.id };
    });
  },

  removeElement: (id) => {
    set((state) => {
      const newElements = removeFromTree(state.elements, id);
      get().pushHistory(newElements);
      return {
        elements: newElements,
        selectedId: state.selectedId === id ? null : state.selectedId,
      };
    });
  },

  selectElement: (id) => set({ selectedId: id }),

  updateProps: (id, newProps) => {
    set((state) => {
      const newElements = updateInTree(state.elements, id, (el) => ({
        ...el,
        props: { ...el.props, ...newProps },
      }));
      get().pushHistory(newElements);
      return { elements: newElements };
    });
  },

  reorderElements: (newElements) => {
    set({ elements: newElements });
    get().pushHistory(newElements);
  },

  moveElement: (fromIndex, toIndex) => {
    set((state) => {
      const els = [...state.elements];
      const [moved] = els.splice(fromIndex, 1);
      els.splice(toIndex, 0, moved);
      get().pushHistory(els);
      return { elements: els };
    });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return;
    const prev = JSON.parse(JSON.stringify(history[historyIndex - 1]));
    set({ elements: prev, historyIndex: historyIndex - 1 });
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return;
    const next = JSON.parse(JSON.stringify(history[historyIndex + 1]));
    set({ elements: next, historyIndex: historyIndex + 1 });
  },

  clearCanvas: () => {
    set({ elements: [], selectedId: null });
    get().pushHistory([]);
  },
}));

function addChildToParent(elements, parentId, newEl, columnIndex) {
  return elements.map((el) => {
    if (el.id === parentId) {
      if (el.type === 'columns') {
        const children = el.props.children.map((col, i) =>
          i === columnIndex ? [...col, newEl] : col
        );
        return { ...el, props: { ...el.props, children } };
      }
      return {
        ...el,
        props: {
          ...el.props,
          children: [...(el.props.children || []), newEl],
        },
      };
    }
    if (el.props?.children && Array.isArray(el.props.children)) {
      if (el.type === 'columns') {
        const children = el.props.children.map((col) =>
          Array.isArray(col) ? addChildrenArray(col, parentId, newEl, columnIndex) : col
        );
        return { ...el, props: { ...el.props, children } };
      }
      return {
        ...el,
        props: {
          ...el.props,
          children: addChildToParent(el.props.children, parentId, newEl, columnIndex),
        },
      };
    }
    return el;
  });
}

function addChildrenArray(arr, parentId, newEl, columnIndex) {
  return arr.map((el) => {
    if (el.id === parentId) {
      return {
        ...el,
        props: {
          ...el.props,
          children: [...(el.props.children || []), newEl],
        },
      };
    }
    return el;
  });
}

function removeFromTree(elements, id) {
  return elements
    .filter((el) => el.id !== id)
    .map((el) => {
      if (el.type === 'columns' && Array.isArray(el.props?.children)) {
        const children = el.props.children.map((col) =>
          Array.isArray(col) ? removeFromTree(col, id) : col
        );
        return { ...el, props: { ...el.props, children } };
      }
      if (Array.isArray(el.props?.children)) {
        return {
          ...el,
          props: { ...el.props, children: removeFromTree(el.props.children, id) },
        };
      }
      return el;
    });
}

function updateInTree(elements, id, updater) {
  return elements.map((el) => {
    if (el.id === id) return updater(el);
    if (el.type === 'columns' && Array.isArray(el.props?.children)) {
      const children = el.props.children.map((col) =>
        Array.isArray(col) ? updateInTree(col, id, updater) : col
      );
      return { ...el, props: { ...el.props, children } };
    }
    if (Array.isArray(el.props?.children)) {
      return {
        ...el,
        props: { ...el.props, children: updateInTree(el.props.children, id, updater) },
      };
    }
    return el;
  });
}

export { DEFAULT_PROPS };
export default useLayoutStore;
