# React Context Demo (my-context-app)

Невеликий демо-проєкт для практики React Context у багаторівневій архітектурі компонентів.

## Функціонал

- Глобальна тема (light / dark), що зберігається в контексті.
- Список користувачів, що передається через контекст без пропс-дрилінгу.
- Кілька рівнів вкладеності компонентів.
- Використання `React.memo` для оптимізації списку користувачів.

## Встановлення та запуск

```bash
git clone https://github.com/Irynaqq/my-context-app
cd my-context-app
npm install
npm run dev
