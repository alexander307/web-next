# Spec Delta

## Purpose

Предоставляет авторизованным пользователям демонстрационный экран оплаты с индикатором загрузки и автоматическим возвратом в личный кабинет.

## ADDED Requirements

### Requirement: Show a simulated payment loading state

Система SHALL показывать авторизованному пользователю на странице `/payment` состояние загрузки в течение 4 секунд, не выполняя реальную транзакцию и не сохраняя подписку.

#### Scenario: Open the payment page as an authenticated user

- **WHEN** авторизованный пользователь открывает `/payment`
- **THEN** система показывает индикатор загрузки, не списывает деньги и не сохраняет подписку

#### Scenario: Finish the simulated payment flow

- **WHEN** состояние загрузки отображалось 4 секунды
- **THEN** система перенаправляет пользователя на `/dashboard`

### Requirement: Require authentication for the payment page

Система SHALL перенаправлять неавторизованного пользователя со страницы `/payment` на `/login`.

#### Scenario: Open the payment page as a guest

- **WHEN** неавторизованный пользователь напрямую открывает `/payment`
- **THEN** система перенаправляет его на `/login` и не показывает состояние загрузки
