class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {

    let animais = [];
    let listaTemp = [];
    let pessoa1 = [];
    let pessoa2 = [];
    let list = [];
    const MAX = 7;
    const listaBrinq = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
    const listaNomes = ['Rex', 'Mimi', 'Fofo', 'Zero', 'Bola', 'Bebe', 'Loco'];

    const brinq1 = brinquedosPessoa1.split(',');

    for (let i = 0; i < brinq1.length; i++) {
      if (listaBrinq.includes(brinq1[i]) == false) {
        return {
          erro: 'Brinquedo inválido'
        }
      }

      if (listaTemp.includes(brinq1[i]) == false) {
        listaTemp.push(brinq1[i]);
      } else {
        return {
          erro: 'Brinquedo inválido'
        }
      }

      if (i == brinq1.length - 1) {
        listaTemp = [];
      }
    }

    const brinq2 = brinquedosPessoa2.split(',');

    for (let i = 0; i < brinq2.length; i++) {
      if (listaBrinq.includes(brinq2[i]) == false) {
        return {
          erro: 'Brinquedo inválido'
        }
      }

      if (listaTemp.includes(brinq2[i]) == false) {
        listaTemp.push(brinq2[i]);
      } else {
        return {
          erro: 'Brinquedo inválido'
        }
      }

      if (i == brinq2.length - 1) {
        listaTemp = [];
      }
    }

    const ordemInput = ordemAnimais.split(',');
    //ordemInput.sort();

    for (let i = 0; i < ordemInput.length; i++) {
      if (listaNomes.includes(ordemInput[i]) == false) {
        return {
          erro: 'Animal inválido'
        };
      }

      if (listaTemp.includes(ordemInput[i]) == false) {
        listaTemp.push(ordemInput[i]);
      } else {
        return {
          erro: 'Animal inválido'
        }
      }

      if (i == ordemInput.length - 1) {
        listaTemp = [];
      }
    }

    function criarAnimais(nome, especie, ...brinquedos) {

      return {
        nome,
        especie,
        brinquedos
      };
    }

    function atribuirAnimais() {
      animais.push(criarAnimais('Rex', 'cão', 'RATO', 'BOLA'));
      animais.push(criarAnimais('Mimi', 'gato', 'BOLA', 'LASER'));
      animais.push(criarAnimais('Fofo', 'gato', 'BOLA', 'RATO', 'LASER'));
      animais.push(criarAnimais('Zero', 'gato', 'RATO', 'BOLA'));
      animais.push(criarAnimais('Bola', 'cão', 'CAIXA', 'NOVELO'));
      animais.push(criarAnimais('Bebe', 'cão', 'LASER', 'RATO', 'BOLA'));
      animais.push(criarAnimais('Loco', 'jabuti', 'SKATE', 'RATO'));
    }

    atribuirAnimais();

    function checkBrinquedos(brinquedos, brinquedosAnimais) {

      let check = 0;
      for (let i = 0; i < brinquedosAnimais.length; i++) {
        if (brinquedos.includes(brinquedosAnimais[i])) {
          check++;
        }
      }

      if (check == brinquedosAnimais.length) {
        return true;
      } else {
        return false;
      }
    }

    function checkOrdemBrinquedos(brinquedos, animais) {

      for (let i = 0; i < brinquedos.length; i++) {
        if (brinquedos[i] == animais[0]) {
          for (let j = i; j < brinquedos.length; j++) {
            if (brinquedos[j] == animais[1]) {
              if (animais.length > 2) {
                for (let k = j; k < brinquedos.length; k++) {
                  if (brinquedos[k] == animais[2]) {
                    return true;
                  }
                }
              } else {
                return true;
              }
            }
          }
        }
      }

      return false;
    }

    for (let i = 0; i < ordemInput.length; i++) {
      for (let j = 0; j < animais.length; j++) {
        if (ordemInput[i] == animais[j].nome) {

          if (checkBrinquedos(brinq1, animais[j].brinquedos) && checkOrdemBrinquedos(brinq1, animais[j].brinquedos) && pessoa1.length <= 3) {

            pessoa1.push(animais[j]);

          }

          if (checkBrinquedos(brinq2, animais[j].brinquedos) && checkOrdemBrinquedos(brinq2, animais[j].brinquedos) && pessoa2.length <= 3) {

            pessoa2.push(animais[j]);

          }
        }
      }
    }


    function removerDuplicados(Pessoa1, Pessoa2) {

      for (let i = Pessoa1.length - 1; i >= 0; i--) {
        for (let j = Pessoa2.length - 1; j >= 0; j--) {
          if (Pessoa1[i].nome == Pessoa2[j].nome) {
            Pessoa1.splice(i, 1);
            Pessoa2.splice(j, 1);
            break;
          }
        }
      }
    }

    removerDuplicados(pessoa1, pessoa2);

    function checkGatos(Pessoa) {
      for (let i = 0; i < Pessoa.length; i++) {
        if (Pessoa[i].especie === 'gato') {
          return true;
        }
      }

      return false;
    }

    function checkLoco(Pessoa) {

      for (let i = 0; i < Pessoa.length; i++) {
        if (Pessoa[i].nome == 'Loco') {
          return true;
        }
      }

      return false;
    }

    function checkAnimais(Pessoa) {

      let max = Pessoa.length;

      if (max == 0) {
        return;
      }

      if (max == 1 && checkLoco(Pessoa) == true) {
        return;
      }

      if (checkGatos(Pessoa) == true && max > 1) {

        let temp;
        for (let i = 0; i < max; i++) {
          if (Pessoa[i].especie == 'gato') {
            temp = i;
          }
        }

        for (let j = 0; j < max; j++) {
          for (let k = 0; k < max; k++) {
            if (Pessoa[temp].brinquedos.includes(Pessoa[j].brinquedos[k]) && Pessoa[j] != Pessoa[temp]) {

              Pessoa.splice(j, 1);
              return;
            }
          }
        }

        return;

      }

    }

    checkAnimais(pessoa1);
    checkAnimais(pessoa2);

    for (let i = 0; i < ordemInput.length; i++) {

      let check = 0;
      for (let j = 0; j < pessoa1.length; j++) {
        if (pessoa1[j].nome == ordemInput[i]) {
          list.push(`${ordemInput[i]} - pessoa 1`);
          check++;
        }
      }
      for (let j = 0; j < pessoa2.length; j++) {
        if (pessoa2[j].nome == ordemInput[i]) {
          list.push(`${ordemInput[i]} - pessoa 2`);
          check++;
        }
      }

      if (check == 0) {
        list.push(`${ordemInput[i]} - abrigo`);
      }

    }

    list.sort();

    return {
      lista: list
    }

  }
}

export { AbrigoAnimais as AbrigoAnimais };
