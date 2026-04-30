class MemoryStorage implements Storage {
  private readonly entries = new Map<string, string>()

  get length(): number {
    return this.entries.size
  }

  clear(): void {
    this.entries.clear()
  }

  getItem(key: string): string | null {
    return this.entries.get(key) ?? null
  }

  key(index: number): string | null {
    return Array.from(this.entries.keys())[index] ?? null
  }

  removeItem(key: string): void {
    this.entries.delete(key)
  }

  setItem(key: string, value: string): void {
    this.entries.set(key, value)
  }
}

const testLocalStorage: Storage = new MemoryStorage()

function installLocalStorage(target: object): void {
  const descriptor = Object.getOwnPropertyDescriptor(target, 'localStorage')

  if (!descriptor || descriptor.configurable) {
    Object.defineProperty(target, 'localStorage', {
      configurable: true,
      value: testLocalStorage,
    })
  }
}

installLocalStorage(globalThis)

if (typeof window !== 'undefined') {
  installLocalStorage(window)
}
