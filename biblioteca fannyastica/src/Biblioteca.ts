import Usuario from "./Usuario"
import ItemAcervo from "./ItemAcervo"
import Emprestimo from "./Emprestimo"

export default class Biblioteca {
    private usuarios: Usuario[] = []
    private itens: ItemAcervo[] = []
    private emprestimos: Emprestimo[] = []

    cadastrarUsuario(usuario: Usuario): void {
        this.usuarios.push(usuario)
    }

    cadastrarItem(item: ItemAcervo): void {
        this.itens.push(item)
    }

    emprestar(matricula: string, codigo: string): void {
    
        let posUsuario = -1
        for (let i = 0; i < this.usuarios.length; i++) {
            if (this.usuarios[i].getMatricula() == matricula) {
                posUsuario = i
            }
        }
        let posItem = -1
        for (let i = 0; i < this.itens.length; i++) {
            if (this.itens[i].getCodigo() == codigo) {
                posItem = i
            }
        }

       
        if (posUsuario == -1) {
            console.log(`Usuário com matrícula ${matricula} não encontrado`)
            return
        }
        if (posItem == -1) {
            console.log(`Item com código ${codigo} não encontrado`)
            return
        }
        if (this.usuarios[posUsuario].estaBloqueado()) {
            console.log(`Usuário com matrícula ${matricula} está bloqueado`)
            return
        }
        if (!this.itens[posItem].estaDisponivel()) {
            console.log(`Item com código ${codigo} está indisponível`)
            return
        }

        this.itens[posItem].marcarComoEmprestado()
        this.emprestimos.push(new Emprestimo(this.usuarios[posUsuario], this.itens[posItem]))
        console.log(`${this.usuarios[posUsuario].getNome()} pegou: ${this.itens[posItem].getTitulo()}`)
    }

    devolver(codigo: string): void {
        for (let i = 0; i < this.emprestimos.length; i++) {
            if (this.emprestimos[i].estaAtivo() && this.emprestimos[i].getItem().getCodigo() == codigo) {
                this.emprestimos[i].getItem().marcarComoDevolvido()
                this.emprestimos[i].encerrar()
                console.log(`Devolvido: ${this.emprestimos[i].getItem().getTitulo()}`)
                return
            }
        }
        console.log(`Não há empréstimo ativo para o item ${codigo}`)
    }

    itensDisponiveis(): ItemAcervo[] {
        let disponiveis: ItemAcervo[] = []
        for (let i = 0; i < this.itens.length; i++) {
            if (this.itens[i].estaDisponivel()) {
                disponiveis.push(this.itens[i])
            }
        }
        return disponiveis
    }
}
