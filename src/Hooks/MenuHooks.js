import { useEffect, useState } from "react"
import { menuCategoria } from "../Api/BaseApi";

export const MenuHooks = () => {

    const [menu, setMenu] = useState({
        menu: null,
        isLoading: false,
        hasError: null
    });

    const MenuCategoria = async () => {
        setMenu({
            ...menu, isLoading: true,
        });
        const data = await menuCategoria();
        setMenu({
            menu: data,
            isLoading: false,
            hasError: null
        });        
    }
    useEffect(() => {
        MenuCategoria();

    }, [])
    return {
        menu: menu.menu,
        isLoading : menu.isLoading,
        hasError: menu.hasError
    }
}
