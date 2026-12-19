# instant-navigation Specification

## Purpose

Обеспечивает рендеринг содержимого маршрутов во время запуска браузерного mock service worker, чтобы Next.js мог проверять сегменты для instant navigation.

## Requirements

### Requirement: Keep route content rendered during mock worker startup

Система SHALL сохранять сегменты маршрута отрендеренными и доступными для instant-navigation validation независимо от ожидающего или неудачного запуска браузерного MSW.

#### Scenario: Worker startup is still pending

- **WHEN** посетитель открывает маршрут, пока service worker ещё запускается
- **THEN** содержимое маршрута отображается, а сегмент остаётся доступен для проверки instant navigation

#### Scenario: Worker startup fails

- **WHEN** запуск браузерного MSW завершается ошибкой
- **THEN** содержимое маршрута остаётся отображённым, а ошибка запуска явно регистрируется

### Requirement: Preserve mock authentication requests

Система SHALL ожидать готовности браузерного MSW перед отправкой mock-запросов входа и регистрации, чтобы эти запросы не обходили handlers во время запуска worker.

#### Scenario: Submit a mock authentication request while startup is pending

- **WHEN** пользователь отправляет форму входа или регистрации, пока service worker ещё запускается
- **THEN** запрос ожидает готовности MSW и затем обрабатывается существующим mock handler

#### Scenario: Mock worker startup fails during submission

- **WHEN** запуск service worker завершается ошибкой до отправки mock-запроса
- **THEN** запрос не отправляется в обход MSW, а форма показывает ошибку связи
