/* =========================================================
   NEXUS STORE — main.js
   Переключение вкладок каталога, показ доп. стран, FAQ-аккордеон
   ========================================================= */

/**
 * Переключает активную категорию каталога (Stars / Premium / Numbers / Gifts).
 * Работает и при вызове из верхнего меню (openTab('stars')),
 * и из кнопок каталога (openTab('stars', this)) — подсветка кнопки
 * определяется по названию вкладки, а не по переданному элементу,
 * поэтому оба источника клика всегда синхронизированы между собой.
 */
function openTab(tab) {

  // скрыть все категории, показать нужную
  document.querySelectorAll('.category').forEach(function (section) {
    section.classList.toggle('active', section.id === tab);
  });

  // подсветить нужную кнопку среди кнопок каталога (.category-nav)
  document.querySelectorAll('.category-nav button').forEach(function (btn) {
    var onclickAttr = btn.getAttribute('onclick') || '';
    var isMatch = onclickAttr.indexOf("openTab('" + tab + "'") !== -1;
    btn.classList.toggle('active', isMatch);
  });

  // подсветить нужную кнопку в верхнем меню (.nav)
  document.querySelectorAll('.nav button').forEach(function (btn) {
    var onclickAttr = btn.getAttribute('onclick') || '';
    var isMatch = onclickAttr.indexOf("openTab('" + tab + "'") !== -1;
    btn.classList.toggle('active', isMatch);
  });

  // при смене вкладки сбрасываем "Показать ещё страны" обратно в исходное состояние
  if (tab === 'numbers') {
    var moreBtn = document.querySelector('#numbers .show-more-btn');
    var hiddenCountries = document.querySelectorAll('#numbers .hidden-country');
    if (moreBtn && hiddenCountries.length) {
      hiddenCountries.forEach(function (el) {
        el.style.display = 'none';
      });
      moreBtn.textContent = 'Показать ещё страны';
    }
  }
}

/**
 * Показывает/скрывает дополнительные страны в разделе Numbers.
 * Кнопка сама меняет подпись в зависимости от состояния.
 */
function toggleCountries(btn) {

  var hiddenCountries = document.querySelectorAll('.hidden-country');
  if (!hiddenCountries.length) return;

  var isHidden = hiddenCountries[0].style.display === 'none' || hiddenCountries[0].style.display === '';

  hiddenCountries.forEach(function (el) {
    el.style.display = isHidden ? 'flex' : 'none';
    el.style.flexDirection = 'column';
  });

  btn.textContent = isHidden ? 'Скрыть страны' : 'Показать ещё страны';
}

/* =========================================================
   FAQ — раскрывающиеся вопросы
   ========================================================= */

document.addEventListener('DOMContentLoaded', function () {

  document.querySelectorAll('.faq-question').forEach(function (question) {
    question.addEventListener('click', function () {

      var item = question.closest('.faq-item');
      var answer = item.querySelector('.faq-answer');
      var inner = item.querySelector('.faq-answer-inner');
      var isOpen = item.classList.contains('active');

      if (isOpen) {
        // закрываем: возвращаем max-height к 0
        answer.style.maxHeight = '0px';
        item.classList.remove('active');
      } else {
        // открываем: выставляем точную высоту содержимого
        answer.style.maxHeight = inner.offsetHeight + 'px';
        item.classList.add('active');
      }

    });
  });

});