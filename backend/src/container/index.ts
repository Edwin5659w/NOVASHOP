/**
 * Contenedor de Dependency Injection (manual / lightweight).
 * En etapas posteriores se registrarán repositorios, servicios y controladores.
 */
export class Container {
  private readonly registry = new Map<string, unknown>();

  public register<T>(token: string, instance: T): void {
    this.registry.set(token, instance);
  }

  public resolve<T>(token: string): T {
    const instance = this.registry.get(token);

    if (instance === undefined) {
      throw new Error(`DI token not registered: ${token}`);
    }

    return instance as T;
  }

  public has(token: string): boolean {
    return this.registry.has(token);
  }
}

export const container = new Container();
