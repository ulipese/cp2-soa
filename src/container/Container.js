class Container {
   // Inversion of Control (IoC) container for dependency injection
  constructor() {
    this.services = new Map();
    this.singletons = new Map();
  }

  /**
   * Register a singleton service
   * @param {string} name - Service identifier
   * @param {Function} factory - Factory function that creates the service
   */
  registerSingleton(name, factory) {
    this.services.set(name, { factory, isSingleton: true });
  }

  /**
   * Register a transient service (new instance each time)
   * @param {string} name - Service identifier
   * @param {Function} factory - Factory function that creates the service
   */
  registerTransient(name, factory) {
    this.services.set(name, { factory, isSingleton: false });
  }

  /**
   * Resolve a service by name
   * @param {string} name - Service identifier
   * @returns {*} The service instance
   */
  resolve(name) {
    const service = this.services.get(name);

    if (!service) {
      throw new Error(`Service "${name}" is not registered in the container.`);
    }

    // Check if it's a singleton and already instantiated
    if (service.isSingleton && this.singletons.has(name)) {
      return this.singletons.get(name);
    }

    // Create the instance
    const instance = service.factory(this);

    // Cache if singleton
    if (service.isSingleton) {
      this.singletons.set(name, instance);
    }

    return instance;
  }

  /**
   * Register a class directly (assumes it takes container as parameter)
   * @param {string} name - Service identifier
   * @param {Class} ClassRef - Class to instantiate
   * @param {boolean} isSingleton - Whether to cache as singleton
   */
  registerClass(name, ClassRef, isSingleton = true) {
    if (isSingleton) {
      this.registerSingleton(name, (container) => new ClassRef(container));
    } else {
      this.registerTransient(name, (container) => new ClassRef(container));
    }
  }
}

module.exports = Container;
