let database;

function openDatabase() {
  database ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("qr-ph-offline", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("history", { keyPath: "payload" });
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      const connection = request.result;
      connection.onversionchange = () => {
        connection.close();
        database = undefined;
      };
      resolve(connection);
    };
  }).catch(error => {
    database = undefined;
    throw error;
  });
  return database;
}

async function requestHistory(mode, run) {
  const connection = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = connection.transaction("history", mode);
    const request = run(transaction.objectStore("history"));
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error ?? request.error);
  });
}

export function listHistory() {
  return requestHistory("readonly", store => store.getAll());
}

export function writeHistory(entry) {
  return requestHistory("readwrite", store => store.put(entry));
}

export function deleteHistory(payload) {
  return requestHistory("readwrite", store => store.delete(payload));
}

export function packMatrix(matrix) {
  const size = matrix.getModuleCount();
  const modules = new Uint8Array(Math.ceil(size * size / 8));
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const index = row * size + column;
      if (matrix.isDark(row, column)) modules[index >> 3] |= 1 << (index & 7);
    }
  }
  return { size, modules };
}

export function unpackMatrix({ size, modules }) {
  return {
    getModuleCount: () => size,
    isDark(row, column) {
      const index = row * size + column;
      return Boolean(modules[index >> 3] & (1 << (index & 7)));
    },
  };
}
