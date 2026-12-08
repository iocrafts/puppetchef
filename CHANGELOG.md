# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [4.1.0] - 2026-12-08

### Added
- **MFA Token Command**: New `token` command in `puppetchef.builtin.common` that generates a TOTP code (via `otpauth`) from `PUPPETCHEF_TOTP_SECRET` or a `secret` parameter. Supports optional `digits`, `period`, `algorithm` and `min_validity` (waits for a fresh code when the current one is about to expire).
- **Dependency**: Added `otpauth`.

## [4.0.9] - 2026-08-25

### Changed
- **Update Dependencies**: Upgraded project dependencies to their latest stable versions to ensure compatibility, security, and improved performance.

## [4.0.8] - 2026-04-04

### Changed
- **Update Dependencies**: Upgraded project dependencies to their latest stable versions to ensure compatibility, security, and improved performance.

## [4.0.7] - 2025-11-16

### Changed
- **Update Dependencies**: Upgraded project dependencies to their latest stable versions to ensure compatibility, security, and improved performance.

## [4.0.6] - 2025-11-16

### Changed
- **Update Dependencies**: Upgraded project dependencies to their latest stable versions to ensure compatibility, security, and improved performance.

## [4.0.5] - 2025-08-06

### Changed
- **Update Dockerfile**: Added bin path to PATH variable.
- **Update Workflows**: Added paths-ignore for testing on pull requests.

## [4.0.4] - 2025-08-04

### Fixed
- **Dockerfile**: Fixed issue with workdir not owned by the node user.

## [4.0.3] - 2025-08-04

### Changed
- **Update Dependencies**: Upgraded project dependencies to their latest stable versions to ensure compatibility, security, and improved performance.
- **Update Dockerfile**: Upgraded node version.

## [4.0.2] - 2025-06-03

### Changed
- **Update Organization**: Upgraded project organization.

## [4.0.1] - 2025-06-03

### Changed
- **Update Dependencies**: Upgraded project dependencies to their latest stable versions to ensure compatibility, security, and improved performance.

## [4.0.0] - 2025-04-30

### Added
- **Integration Test**: Added a new integration test to validate the entire program using a recipe as input without mocking.
- **Chromium Installation in CI**: Updated GitHub Actions workflow to install Chromium for browser-based tests.
- **Recipe Execution**: Added de/serialization of JSON objects and support for ENV variables.

### Changed
- **Recipe Schema**: Introduced support for template engine via Handlebarjs.

### Fixed
- **Recipe Execution**: Fixed issues with variable registration and handling of undefined values during recipe execution.

### Removed
- **Deprecated Options**: Removed unused or deprecated ENV variables for better clarity and maintainability.

## [3.3.0] - 2025-04-29

### Added
- **Common Plugins**: Added return of innerText from select.
- **Integration Test**: Added a new integration test to validate the entire program using a recipe as input.
- **Chromium Installation in CI**: Updated GitHub Actions workflow to install Chromium for browser-based tests.

## [3.2.4] - 2025-04-27

### Added
- **Logger Methods**: Enhanced logger functionality to dynamically print all available methods for debugging purposes.

### Fixed
- **Logger Error Handling**: Resolved an issue where `logger.error` was not recognized as a function in certain scenarios.
- **Plugin Execution**: Improved error handling during plugin execution to ensure proper logging and variable registration.

## [3.2.3] - 2025-04-14

### Fixed
- Handled return code from main function.

## [3.2.2] - 2025-04-14

### Changed
- **Return Code**: Returned code from main function.

## [3.2.1] - 2025-04-12

### Changed
- **Common Logger**: Improved logging module with additional logging levels.

## [3.2.0] - 2025-04-09

### Added
- **Common Logger**: Logging is now its own module controlled by environment variables.

### Removed
- **Verbose Option**: Removed the `verbose` option from command line.

## [3.1.0] - 2025-04-08

### Added
- **Common Plugins**: Added built-in common plugins and the ability to refer to them with commands.
- **Common Commands**: Introduced common commands for easier automation.

### Changed
- **Schema Update**: Moved to an Ansible-like schema for better structure and flexibility.
- **Tasks Over Steps**: Replaced `steps` with `tasks` in the recipe schema for improved clarity and functionality.

### Removed
- **Helper Module**: Removed the `helper` module as part of the refactoring.

### Documentation
- Updated documentation to reflect the new schema and task-based structure.
- Cleaned up and improved inline documentation for recipes and commands.

## [3.0.0] - 2025-04-02

### Added
- **Syntax Check**: Replaced `dry-run` mode with `syntax-check` for validating recipes.

### Changed
- **Schema Update**: Moved to an Ansible-like schema for better structure and flexibility.
- **Tasks Over Steps**: Replaced `steps` with `tasks` in the recipe schema for improved clarity and functionality.

### Removed
- **Helper Module**: Removed the `helper` module as part of the refactoring.

### Documentation
- Updated documentation to reflect the new schema and task-based structure.
- Cleaned up and improved inline documentation for recipes and commands.

## [2.0.0] - 2025-03-20

### Added
- Support for puppeteer-extra with user preferences plugin
- New configuration schema for better browser control
- Timeout options for all operations
- Dry-run mode for recipe validation
- Support for custom plugins via `--extra` option
- Improved command line interface with better argument handling

### Changed
- Refactored action handling to pass page as argument
- Changed debug option to verbose for better clarity
- Updated recipe schema for better structure
- Improved documentation and README
- Enhanced error handling and logging

### Fixed
- Removed unnecessary await statements
- Fixed browser console logging
- Improved error handling in recipe execution

### Documentation
- Added comprehensive API documentation
- Updated README with new features and examples
- Added more example recipes
- Improved command line usage documentation

## [1.0.0] - 2025-01-23

### Added
- Initial release
- Basic recipe schema support
- Command line interface with recipe and config options
- Support for select and action operations
- Wait, polling, and element handling functionality
- Error handling for required operations

