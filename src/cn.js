  const CN_DIGIT = ['零','一','二','三','四','五','六','七','八','九'];
  const CN_UNIT = ['','十','百','千','萬'];

  function numberToChinese(n){
    if (n === 0) return '零';
    const s = String(n);
    const len = s.length;
    let result = '';
    let needZero = false;
    for (let i=0; i<len; i++){
      const d = parseInt(s[i], 10);
      const unitPos = len - i - 1;
      if (d === 0){
        needZero = true;
        continue;
      }
      if (needZero){
        result += '零';
        needZero = false;
      }
      let digitChar = CN_DIGIT[d];
      if (d === 2 && unitPos >= 2) digitChar = '兩'; // 兩百 / 兩千 / 兩萬
      if (d === 1 && unitPos === 1 && result === '') digitChar = ''; // 十 not 一十 at the start
      result += digitChar + CN_UNIT[unitPos];
    }
    return result;
  }

