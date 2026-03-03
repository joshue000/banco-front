# BancoFront - Financial Products Management System

A modern Angular application built for managing financial products, developed as a technical challenge for a banking institution. This application demonstrates enterprise-level architecture, best practices, and comprehensive testing strategies.

## Live demo

Visit here: http://3.147.36.68:8080/

---

## Quick Start

### Option 1: Using Docker (Recommended)

Execute the bash script to build and run the application in a Docker container:

```bash
./run.sh
```

Access the application at: http://localhost:8080

To stop the container:

```bash
./docker-stop.sh
```

### Option 2: Using Docker Manually

```bash
docker build -t banco-front .
docker run -d --name banco-front-container -p 8080:80 banco-front
```

### Option 3: Clone from GitHub and Run Locally

```bash
# Clone the repository
git clone https://github.com/joshue000/banco-front
cd banco-front

# Install dependencies
npm install

# Run development server
npm start
```

Access the application at: http://localhost:4200

---

## Architecture

### Overview

The application follows a **Feature-Based Modular Architecture** with clear separation of concerns organized into core, features, shared, and constants modules. This structure promotes maintainability, scalability, and code reusability.

### Redux Pattern with NgRx

The application implements Redux architecture using NgRx for predictable state management. The store serves as a single source of truth, actions describe state changes, reducers handle state transitions as pure functions, effects manage side effects like API calls, and selectors provide memoized state queries for optimal performance.

### Layered Architecture

The application is structured in three main layers: the Presentation Layer handles UI components, the Business Logic Layer manages state through NgRx store with actions, effects, and reducers, and the Data Access Layer abstracts API communication through services and repositories.

### Feature Module Pattern

Each feature is self-contained with its own components (both smart and presentational), services, store configuration, models and DTOs, custom validators, and routing configuration. This modular approach enables lazy loading and independent feature development.

---

## Design Patterns

The application implements multiple design patterns to ensure maintainability, scalability, and code quality. Each pattern is documented in the code with the nomenclature `[DP-PATTERN_NAME]`.

### Pattern Nomenclature Reference

| Code Tag | Pattern Name | Description |
|----------|-------------|-------------|
| `[DP-SINGLETON]` | Singleton Pattern | Ensures a class has only one instance throughout the application |
| `[DP-OBSERVER]` | Observer Pattern | Defines one-to-many dependency between objects for reactive updates |
| `[DP-REPOSITORY]` | Repository Pattern | Abstracts data access logic from business logic |
| `[DP-MAPPER]` | Data Mapper Pattern | Transforms between domain models and data transfer objects |
| `[DP-INTERCEPTOR]` | Interceptor Pattern | Intercepts HTTP requests to add cross-cutting concerns |
| `[DP-STRATEGY]` | Strategy Pattern | Defines a family of interchangeable algorithms |
| `[DP-FACADE]` | Facade Pattern | Provides simplified interface to complex subsystems |
| `[DP-COMMAND]` | Command Pattern | Encapsulates requests as objects for flexible execution |
| `[DP-REDUCER]` | Reducer Pattern | Pure functions that produce new state based on actions |
| `[DP-SELECTOR]` | Selector Pattern | Memoized state queries for efficient data retrieval |
| `[DP-COMPOSITE]` | Composite Pattern | Composes objects into tree structures for hierarchical operations |
| `[DP-PRESENTER]` | Presenter Pattern | Separates presentation logic from view rendering |
| `[DP-COMPONENT]` | Component Pattern | Encapsulates reusable UI elements with defined interfaces |
| `[DP-FACTORY]` | Factory Pattern | Creates objects without specifying exact classes |
| `[DP-IMMUTABLE]` | Immutability Pattern | Ensures state objects are never mutated directly |

### Pattern Implementations

**Singleton Pattern**: Applied to all core services (LoadingService, ModalService, ErrorHandlerService, ProductsService) using Angular's dependency injection with `providedIn: 'root'`. This ensures a single instance is shared across the entire application.

**Observer Pattern**: Extensively used throughout the application with RxJS Observables and BehaviorSubjects. Services expose observable streams that components subscribe to for reactive updates. NgRx Store also implements this pattern for state management.

**Repository Pattern**: The ProductsService acts as a repository, abstracting all data access operations. It provides a clean API for CRUD operations while hiding implementation details like HTTP calls and data transformation.

**Data Mapper Pattern**: The ProductMapper class transforms between API DTOs and domain models. This separation ensures the domain model remains independent of external data structures and allows for easy API changes.

**Interceptor Pattern**: The LoadingInterceptor intercepts all HTTP requests to automatically show and hide loading indicators. This cross-cutting concern is handled transparently without modifying individual service calls.

**Strategy Pattern**: Implemented in custom validators (DateValidators) and error handling (ErrorHandlerService). Different validation strategies can be applied based on context, and error handling strategies vary by error type.

**Facade Pattern**: The ProductFormComponent acts as a facade, simplifying complex form validation, state management, and user interaction logic behind a clean component interface.

**Command Pattern**: NgRx Actions represent commands that encapsulate all information needed to perform operations. Actions are dispatched to trigger state changes and side effects.

**Reducer Pattern**: NgRx reducers are pure functions that take current state and an action, returning new state. They never mutate existing state, ensuring predictability and enabling time-travel debugging.

**Selector Pattern**: NgRx selectors provide memoized queries into the state tree. They compute derived state efficiently and only recalculate when dependencies change.

**Composite Pattern**: Selectors compose other selectors to build complex queries. For example, selectVisibleProducts composes selectFilteredProducts, selectPageSize, and selectCurrentPage.

**Presenter Pattern**: Smart components (ProductFormComponent, ProductTableComponent) act as presenters, managing business logic and state while delegating rendering to templates.

**Factory Pattern**: Validator factory methods create validator functions dynamically. DateValidators provides factory methods that return configured validator functions.

**Immutability Pattern**: All state updates in NgRx create new objects rather than mutating existing ones. This ensures predictable state changes and enables efficient change detection.

---

## Best Practices

### Code Organization
Feature-based structure with clear separation of concerns. Each feature is self-contained with its own components, services, store, and routing. The DRY principle is applied through reusable components and services. Single Responsibility Principle ensures each class has one reason to change.

### State Management
Immutable state ensures data is never mutated directly. Unidirectional data flow makes state changes predictable. Centralized state provides a single source of truth. Reactive programming with RxJS handles asynchronous operations elegantly.

### Type Safety
Strong typing with TypeScript interfaces and types throughout the application. DTOs separate data transfer objects from domain models. Type guards provide runtime type checking where needed. TypeScript strict mode is enabled for maximum type safety.

### Error Handling
Centralized error handling through ErrorHandlerService. User-friendly error messages are displayed via ModalService. Structured logging service tracks errors. Graceful degradation provides fallback UI for error states.

### Performance Optimization
Lazy loading of feature modules reduces initial bundle size. Memoized selectors ensure efficient state queries. OnPush change detection strategy optimizes rendering. TrackBy functions enable efficient list rendering. Search input debouncing reduces unnecessary operations.

### Code Quality
Consistent naming conventions throughout the codebase. Centralized configuration through constants. Design pattern documentation with standardized tags. Clean, readable, and maintainable code structure.

### Reactive Forms
Type-safe forms using FormGroup with typed models. Custom validators provide reusable validation logic. Cross-field validation handles complex validation rules. User-friendly error messages guide form completion.

### Dependency Injection
Constructor injection for all dependencies. Services depend on abstractions rather than concrete implementations. Easy to mock dependencies for testing.

### Security
Client-side input validation prevents invalid data submission. Angular's built-in sanitization prevents XSS attacks. Proper CORS configuration for API communication. Sensitive data stored in environment files.

### Accessibility
Semantic HTML provides proper document structure. ARIA labels support screen readers. Full keyboard navigation support. Proper focus management for modal dialogs and forms.

---

## Testing Strategy

### Test Coverage

The application implements comprehensive testing at multiple levels including unit tests for components, services, store (effects, reducers, selectors), and mappers. All critical paths are covered with tests.

### Testing Approach

Tests follow the AAA pattern (Arrange, Act, Assert) for clarity. Each test is isolated and independent. Mock objects replace external dependencies like services, HTTP calls, and store. Tests focus on behavior rather than implementation details.

### Component Testing

Components are tested with mocked dependencies using TestBed configuration. Form validation is thoroughly tested including required fields, length constraints, and custom validators. User interactions like submit, reset, and navigation are verified.

### Store Testing

Effects are tested using provideMockActions to simulate action streams. Reducers are tested as pure functions verifying state transitions. Selectors are tested to ensure correct data derivation and memoization.

### Service Testing

Services are tested with mocked HttpClient. API calls are verified for correct endpoints and payloads. Error handling is tested for various failure scenarios.

### Running Tests

Execute `npm test` to run all tests with Karma and Jasmine. Use `ng test --code-coverage` for coverage reports. Run `ng test --watch=false --browsers=ChromeHeadless` for CI/CD pipelines.

---

## Project Structure

```
BancoFront/
├── src/app/
│   ├── constants/          # Application-wide constants
│   ├── core/               # Singleton services, interceptors, configuration
│   ├── features/           # Feature modules (products)
│   │   └── products/
│   │       ├── components/ # Feature components
│   │       ├── dto/        # Data Transfer Objects
│   │       ├── mappers/    # DTO-Model transformations
│   │       ├── models/     # Domain models
│   │       ├── pages/      # Page components
│   │       ├── services/   # Feature services
│   │       ├── store/      # NgRx state management
│   │       └── validators/ # Custom validators
│   ├── shared/             # Reusable components and modules
│   └── environments/       # Environment configurations
├── Dockerfile              # Docker configuration
├── nginx.conf              # Nginx server configuration
├── run.sh                  # Docker run script
└── docker-stop.sh          # Docker stop script
```

---

## Technologies

**Core**: Angular 15.2, TypeScript 4.9, RxJS 7.8

**State Management**: NgRx 15.4 (Store, Effects, Store Devtools)

**Testing**: Karma, Jasmine

**Deployment**: Docker, Nginx, Node.js 18

**Development**: Angular CLI 15.2.11

---

## Features

### Product Management
List all financial products with pagination and search functionality. Create new products with comprehensive validation. Edit existing products with pre-filled forms. Delete products with confirmation dialogs. Real-time validation including duplicate ID verification.

### User Experience
Responsive design for mobile and desktop. Loading states with visual feedback. User-friendly error messages. Success notifications for completed operations. Configurable pagination (5, 10, 20 items per page). Graceful image fallback for missing logos.

### Validation Rules
Required fields for all product information. Minimum and maximum length constraints. Release date must be today or future. Revision date must be exactly one year after release date. Product ID uniqueness verification via API.

---

## API Integration

The application integrates with a RESTful API for product management. Endpoints include GET /products for listing, POST /products for creation, PUT /products/:id for updates, DELETE /products/:id for deletion, and GET /products/verification/:id for ID verification.

API URL is configured in environment files located at `src/app/environments/environment.ts`.

---

## Docker Deployment

The application uses a multi-stage Docker build for optimal image size. Stage 1 uses Node.js 18 Alpine to build the Angular application. Stage 2 uses Nginx Alpine to serve the static files. The final image is approximately 25MB and production-ready.

The nginx.conf file is configured to support Angular routing with proper fallback to index.html for client-side routes. Gzip compression is enabled for optimal performance.

---

## Development

This project was generated with Angular CLI version 15.2.11.

Run `ng serve` for a development server and navigate to http://localhost:4200. The application will automatically reload on source file changes.

Run `ng build` to build the project. Build artifacts are stored in the `dist/` directory.

Run `ng test` to execute unit tests via Karma.

---

## License

This project was developed as a technical challenge for a banking institution.

---

## Repository

GitHub: https://github.com/joshue000/banco-front

## Author
@joshue000
