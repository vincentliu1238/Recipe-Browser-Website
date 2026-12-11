const Picture = ({ name, className = 'mr-1 inline-block size-[1em] align-[-0.12em]' }) => (
  <img src={`${import.meta.env.BASE_URL}pictures/${name}.svg`} alt="" className={className} />
)

export default Picture