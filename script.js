(() => {
  const displayEl = document.getElementById('display')
  const keys = document.querySelector('.keys')

  let displayStr = '0'
  let expr = ''

  function updateDisplay(){
    displayEl.textContent = displayStr || '0'
  }

  function clearAll(){ displayStr = '0'; expr = '' ; updateDisplay() }

  function backspace(){
    if(displayStr.length <=1){ clearAll(); return }
    displayStr = displayStr.slice(0,-1)
    expr = expr.slice(0,-1)
    if(displayStr === '') displayStr = '0'
    updateDisplay()
  }

  function insertValue(btn){
    const val = btn.getAttribute('data-value')
    const text = btn.textContent
    if(displayStr === '0' && val !=='.'){
      displayStr = text
      expr = val
    } else {
      displayStr += text
      expr += val
    }
    updateDisplay()
  }

  function toggleParen(){
    const open = (expr.match(/\(/g)||[]).length
    const close = (expr.match(/\)/g)||[]).length
    if(open === close || /[+\-*/(]$/.test(expr)){
      displayStr += '('
      expr += '('
    } else {
      displayStr += ')'
      expr += ')'
    }
    updateDisplay()
  }

  function evaluateExpr(){
    try{
      // Basic safety: allow only digits, operators and parentheses
      if(!/^[-+*\/0-9().\s]+$/.test(expr)){
        displayStr = 'Err'
        expr = ''
        updateDisplay()
        return
      }
      // Evaluate
      const result = Function('return ('+expr+')')()
      displayStr = String(result)
      expr = String(result)
      updateDisplay()
    }catch(e){
      displayStr = 'Err'
      expr = ''
      updateDisplay()
    }
  }

  keys.addEventListener('click', e => {
    const btn = e.target.closest('button')
    if(!btn) return
    const action = btn.getAttribute('data-action')
    if(action === 'clear') return clearAll()
    if(action === 'back') return backspace()
    if(action === 'paren') return toggleParen()
    if(action === 'equals') return evaluateExpr()
    if(btn.hasAttribute('data-value')) return insertValue(btn)
  })

  // keyboard support
  window.addEventListener('keydown', e => {
    if(e.key >= '0' && e.key <= '9'){
      const btn = document.querySelector(`button[data-value="${e.key}"]`)
      if(btn) insertValue(btn)
      e.preventDefault()
      return
    }
    if(e.key === '.') { document.querySelector('button[data-value="."]')?.click(); e.preventDefault(); return }
    if(e.key === 'Enter' || e.key === '='){ evaluateExpr(); e.preventDefault(); return }
    if(e.key === 'Backspace'){ backspace(); e.preventDefault(); return }
    if(e.key === 'Escape'){ clearAll(); e.preventDefault(); return }
    if(['+','-','*','/'].includes(e.key)){
      const map = {'+':'+','-':'-','*':'*','/':'/'}
      const btn = document.querySelector(`button[data-value="${map[e.key]}"]`)
      if(btn) insertValue(btn)
      e.preventDefault()
      return
    }
    if(e.key === '(' || e.key === ')'){ document.querySelector('button[data-action="paren"]').click(); e.preventDefault(); return }
  })

  // init
  updateDisplay()
})()
