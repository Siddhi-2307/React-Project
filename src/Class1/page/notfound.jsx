import { useLocation } from "react-router-dom"

export default function NotFound()
{
    const {pathname} = useLocation()
    console.log(pathname);
    return(
        <>
          <h1>Page do not exist at {pathname}</h1>
        </>
    )
}