import './Button.scss'
export const Button = ({loadMore}) => {
    return <button className="btn" onClick={loadMore}>load more</button>
}