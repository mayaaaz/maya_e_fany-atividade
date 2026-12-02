import ItemAcervo from "./ItemAcervo"

export default class Livro extends ItemAcervo {
    prazoEmprestimoDias(): number {
        return 14
    }
}
