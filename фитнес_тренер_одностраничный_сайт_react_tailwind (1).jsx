import React from "react";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-green-600 text-white text-center py-6 text-2xl font-bold">
        Персональный фитнес-тренер
      </header>

      <main className="max-w-4xl mx-auto p-6 space-y-8">
        <section className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Как получить готовый сайт</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>Я собираю проект локально и упаковываю его в папку <strong>build</strong>.</li>
            <li>Ты получаешь ZIP-архив с готовым сайтом.</li>
            <li>Ты загружаешь содержимое архива на любой бесплатный хостинг, например Netlify или Vercel.</li>
          </ol>
        </section>

        <section className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Netlify (простой способ)</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>Зайди на <a href="https://netlify.com" className="text-green-600 font-semibold">netlify.com</a> и зарегистрируйся.</li>
            <li>Перетащи папку <strong>build</strong> (из архива) в окно загрузки на сайте.</li>
            <li>Получишь ссылку вида <code>https://твоё-имя.netlify.app</code>.</li>
          </ol>
        </section>

        <section className="bg-white shadow rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">Vercel</h2>
          <ol className="list-decimal list-inside space-y-2">
            <li>Разархивируй проект.</li>
            <li>Зайди на <a href="https://vercel.com" className="text-green-600 font-semibold">vercel.com</a> и выбери «Deploy Project».</li>
            <li>Укажи папку с проектом и нажми <strong>Deploy</strong>.</li>
            <li>Получишь ссылку вида <code>https://твоё-имя.vercel.app</code>.</li>
          </ol>
        </section>
      </main>

      <footer className="text-center text-gray-500 py-6 text-sm">
        💡 Могу собрать проект прямо сейчас и выдать тебе архив с готовым сайтом.
      </footer>
    </div>
  );
}
