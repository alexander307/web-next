# Spec Delta

## ADDED Requirements

### Requirement: Offer a shared payment action for pricing plans

Система SHALL показывать одну общую кнопку справа под карточками тарифов: авторизованному пользователю — «Оплатить» после выбора тарифа, а гостю — «Войти для оплаты».

#### Scenario: Pay for the selected plan

- **WHEN** авторизованный пользователь выбрал тариф и нажимает общую кнопку «Оплатить»
- **THEN** система открывает страницу `/payment` для выбранного тарифа

#### Scenario: Guest starts the payment flow

- **WHEN** неавторизованный посетитель нажимает общую кнопку «Войти для оплаты»
- **THEN** система перенаправляет его на `/login`

#### Scenario: Authenticated user has not selected a plan

- **WHEN** авторизованный пользователь открывает `/pricing` или сбрасывает выбор тарифа
- **THEN** общая кнопка «Оплатить» не отображается
