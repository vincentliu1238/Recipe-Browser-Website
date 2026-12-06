import Button from './Button'

const SurpriseButton = ({onClick}) => {
    return (
        <Button className="bg-toast text-cream hover:bg-cream hover:text-toast" onClick={onClick}>
            Surprise Me!
        </Button>
    )
}

export default SurpriseButton