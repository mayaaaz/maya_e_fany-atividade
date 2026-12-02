import ItemAcervo from "./ItemAcervo"

export default class DVD extends ItemAcervo {
    prazoEmprestimoDias(): number {
        return 7
    }
}
