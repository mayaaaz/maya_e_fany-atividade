import Biblioteca from "./Biblioteca"
import Usuario from "./Usuario"
import Livro from "./Livro"
import DVD from "./DVD"
import Periodico from "./Periodico"
import Equipamento from "./Equipamento"

let biblioteca = new Biblioteca()

let ana = new Usuario("2024-001", "Ana")
let bruno = new Usuario("2024-002", "Bruno")
let carla = new Usuario("2024-003", "Carla")
carla.setBloqueado(true)
biblioteca.cadastrarUsuario(ana)
biblioteca.cadastrarUsuario(bruno)
biblioteca.cadastrarUsuario(carla)

biblioteca.cadastrarItem(new Livro("L001", "POO com Java"))
biblioteca.cadastrarItem(new Livro("L002", "UML"))
biblioteca.cadastrarItem(new Periodico("P001", "Revista de Computação"))
biblioteca.cadastrarItem(new Periodico("P002", "Revista de Engenharia"))
biblioteca.cadastrarItem(new DVD("D001", "Lógica de Programação"))
biblioteca.cadastrarItem(new DVD("D002", "Banco de Dados"))
biblioteca.cadastrarItem(new Equipamento("E001", "Calculadora"))
biblioteca.cadastrarItem(new Equipamento("E002", "Projetor"))

console.log("Disponíveis:", biblioteca.itensDisponiveis().length)

// 3 empréstimos
biblioteca.emprestar("2024-001", "L001")
biblioteca.emprestar("2024-002", "D001")
biblioteca.emprestar("2024-001", "E001")
console.log("Disponíveis após empréstimos:", biblioteca.itensDisponiveis().length)

// erros
biblioteca.emprestar("2024-002", "L001") 
biblioteca.emprestar("2024-999", "L002")
biblioteca.emprestar("2024-003", "L002") 
biblioteca.emprestar("2024-002", "X999") 

// 2 devoluções
biblioteca.devolver("L001")
biblioteca.devolver("D001")
console.log("Disponíveis após devoluções:", biblioteca.itensDisponiveis().length)
