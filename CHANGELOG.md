# Changelog

## [java/v0.5.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.5.0) - 2027-01-01

### Added
- Support Seedance 2.6, Seedance 2.6 Flash, Seedance 2.5 omni_reference_task_type, and the Seedance 2.5 draft creation and final render workflow.

### Removed
- Remove the retired enable_safety_checker option from request parameter types and comments.
  Migration: Omit enable_safety_checker from requests; the API silently ignores it for existing callers.


## [js/v0.7.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.7.0), [ruby/v0.6.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.6.0), [go/v0.7.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.7.0), [python/v0.7.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.7.0) - 2026-12-29

### Added
- Support Seedance 2.6, Seedance 2.6 Flash, Seedance 2.5 omni_reference_task_type, and the Seedance 2.5 draft creation and final render workflow.


## [java/v0.4.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.4.0) - 2026-12-21

### Removed
- Remove the retired enable_safety_checker option from request parameter types and comments.
  Migration: Omit enable_safety_checker from requests; the API silently ignores it for existing callers.


## [js/v0.6.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.6.0), [go/v0.6.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.6.0) - 2026-12-17

### Removed
- Remove the retired enable_safety_checker option from request parameter types and comments.
  Migration: Omit enable_safety_checker from requests; the API silently ignores it for existing callers.


## [python/v0.6.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.6.1) - 2026-11-30

### Fixed
- Require runapi-core~=0.12.0 so the package installs cleanly alongside current RunAPI Python SDKs.


## [python/v0.6.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.6.0) - 2026-11-30

### Breaking
- Require Python 3.10 or newer.
  Migration: Upgrade the Python runtime to 3.10 or newer before installing or upgrading this package.

### Added
- Support Seedance 2.5 Flash with frame and audio-only references and explicit reference task types.
- Accept 4k output resolution for Seedance 2.5, with H.265 (HEVC) 10-bit output.

## [js/v0.5.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.5.0), [ruby/v0.5.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.5.0), [go/v0.5.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.5.0), [java/v0.3.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.3.0) - 2026-11-30

### Added
- Support Seedance 2.5 Flash with frame and audio-only references and explicit reference task types.
- Accept 4k output resolution for Seedance 2.5, with H.265 (HEVC) 10-bit output.


## [python/v0.5.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.5.0) - 2026-11-04

### Breaking
- Require Python 3.10 or newer.
  Migration: Upgrade the Python runtime to 3.10 or newer before installing or upgrading this package.


## [js/v0.4.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.4.2) - 2026-10-28

### Changed
- Update development test tooling to Vitest 3 with Vite 6.
- Update development test tooling to Vitest 4.1.11 with Vite 6.4.4.
- Document fixed 4-15 second durations for unconfirmed Seedance 2.0, 2.0-fast and 2-mini; retain released Seedance 2.5 automatic duration.

## [go/v0.4.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.4.2) - 2026-10-28

### Changed
- Document fixed 4-15 second durations for unconfirmed Seedance 2.0, 2.0-fast and 2-mini; retain released Seedance 2.5 automatic duration.


## [js/v0.4.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.4.1), [go/v0.4.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.4.1) - 2026-10-22

### Changed
- seedance-2.0, seedance-2.0-fast, and seedance-2-mini accept duration_seconds -1 to select video duration automatically; the type documentation and help text describe the new option.
- Seedance 2.5 prompts now accept up to 20480 characters.


## [js/v0.4.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.4.0), [ruby/v0.4.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.4.0), [go/v0.4.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.4.0), [python/v0.4.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.4.0), [java/v0.2.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.2.0) - 2026-09-30

### Changed
- Send request parameters to the service without local validation. Model ids and parameter values the service supports work without an SDK upgrade; static types and enum constants remain for completion.
  Migration: Invalid parameters now fail with the validation error built from the service's 400 response, including its status and message, instead of a validation error raised locally before the request. The error type is unchanged: `ValidationError` in JavaScript, Python, and Ruby, `ValidationException` in Java and PHP, and `ErrValidation` in Go.


## [js/v0.3.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.3.2), [go/v0.3.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.3.2) - 2026-09-28

### Added
- Return usage.cost as a float USD amount on completed async Task query and webhook envelopes.

### Removed
- Remove the public Task billing object from Task envelopes.
  Migration: Read usage.cost on completed Task envelopes. Create, processing, and failed envelopes omit usage.


## [js/v0.3.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.3.1), [ruby/v0.3.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.3.2), [go/v0.3.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.3.1), [python/v0.3.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.3.1) - 2026-09-09

### Fixed
- Reject non-auto aspect ratios for Seedance 2.5 frame-guided video requests before submission.


## [ruby/v0.3.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.3.1) - 2026-09-04

### Changed
- Update the `runapi-core` dependency range so this package remains installable with other current RunAPI Ruby SDKs.


## [js/v0.3.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.3.0), [ruby/v0.3.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.3.0), [go/v0.3.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.3.0), [python/v0.3.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.3.0) - 2026-08-21

### Added
- Accept 1080p output resolution for Seedance 2.5 video generation.


## [ruby/v0.2.15](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.15) - 2026-08-18

### Changed
- Allow Ruby clients to install the core SDK release that adds persistent Files and multipart Uploads alongside this model SDK.


## [js/v0.2.14](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.14), [ruby/v0.2.14](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.14), [go/v0.2.14](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.14), [python/v0.2.3](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.2.3), [java/v0.1.6](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.1.6) - 2026-08-12

### Added
- Add Seedance 2.5 text, frame-guided, and multimodal reference request support.


## [js/v0.2.13](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.13), [ruby/v0.2.13](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.13), [go/v0.2.13](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.13), [python/v0.2.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.2.2), [java/v0.1.5](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.1.5) - 2026-07-29

### Removed
- Remove seedance-v1-lite from the supported Seedance model contract.
  Migration: Use seedance-v1-pro or another supported Seedance model.


## [go/v0.2.12](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.12) - 2026-07-28

### Added
- Expose persisted billing facts on task responses.

### Fixed
- Reject request fields that Seedance model variants do not support before sending the API request.

## [js/v0.2.12](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.12) - 2026-07-28

### Added
- Type task billing facts on task responses.

### Fixed
- Reject request fields that Seedance model variants do not support before sending the API request.

## [ruby/v0.2.12](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.12) - 2026-07-28

### Added
- Expose live pricing through the shared core SDK.

### Fixed
- Reject request fields that Seedance model variants do not support before sending the API request.

## [python/v0.2.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.2.1) - 2026-07-28

### Fixed
- Reject request fields that Seedance model variants do not support before sending the API request.


## [python/v0.2.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.2.0) - 2026-07-24

### Added
- Expose shared Files, Account, and Pricing resources plus typed Task Billing Facts through the Provider Client.


## [js/v0.2.11](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.11), [ruby/v0.2.11](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.11), [go/v0.2.11](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.11), [python/v0.1.4](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.1.4), [java/v0.1.4](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.1.4) - 2026-07-21

### Added
- Add optional `seed` support for Seedance 1.5 Pro and V1 Pro Fast requests with integer range validation.


## [js/v0.2.10](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.10), [ruby/v0.2.10](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.10), [go/v0.2.10](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.10), [python/v0.1.3](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.1.3) - 2026-07-20

### Changed
- Validate model-specific source image and reference image, video, and audio limits from the generated contract.


## [js/v0.2.9](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.9), [ruby/v0.2.9](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.9), [go/v0.2.9](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.9), [python/v0.1.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.1.2), [java/v0.1.3](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.1.3) - 2026-07-08

### Changed
- Add Seedance 2.0 4K resolution support in generated SDK contracts.

## [js/v0.2.8](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.8), [ruby/v0.2.8](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.8), [go/v0.2.8](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.8), [python/v0.1.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.1.1), [java/v0.1.2](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.1.2) - 2026-07-08

### Changed
- Release js/v0.2.8, ruby/v0.2.8, go/v0.2.8, python/v0.1.1, java/v0.1.2.

## [java/v0.1.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.1.1) - 2026-06-25

### Fixed
- Fixed Java retry handling for Retry-After response headers.
- Fixed Java contract validation for action-level conditional rules.
- Refreshed Java SDK metadata for v0.1.1.

## [java/v0.1.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/java%2Fv0.1.0) - 2026-06-24

### Added
- Publish `ai.runapi:runapi-seedance` for Java SDK consumers.
- Include typed Java builders, synchronous client resources, sources, and Javadocs.

## [js/v0.2.7](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.7), [ruby/v0.2.7](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.7), [go/v0.2.7](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.7), [python/v0.1.0](https://github.com/runapi-ai/seedance-sdk/releases/tag/python%2Fv0.1.0) - 2026-06-18

### Changed
- Per-method documentation for all resource methods

## [js/v0.2.6](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.6), [ruby/v0.2.6](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.6), [go/v0.2.6](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.6) - 2026-06-01

### Changed
- Align SDK with upstream Input Contract and public API vocabulary changes
- Update endpoint definitions and field constraints

## [js/v0.2.4](https://github.com/runapi-ai/seedance-sdk/releases/tag/js%2Fv0.2.4), [ruby/v0.2.4](https://github.com/runapi-ai/seedance-sdk/releases/tag/ruby%2Fv0.2.4), [go/v0.2.4](https://github.com/runapi-ai/seedance-sdk/releases/tag/go%2Fv0.2.4) - 2026-05-22

### Changed
- Publish JavaScript, Ruby, and Go SDK artifacts for seedance with per-language GitHub release tags.
- Refresh public README metadata.

## [v0.2.1](https://github.com/runapi-ai/seedance-sdk/releases/tag/v0.2.1) - 2026-05-19

Initial release.
