import "./styles.css"
import HeaderDashBoard from "./header"
import BoxTotais from "./box-totais"
import Entregas from "./entregas"

export const DashBoard = () => {
    return (
        <>
            <HeaderDashBoard/>
            <BoxTotais/>
            <Entregas/>
        </>

    )
}