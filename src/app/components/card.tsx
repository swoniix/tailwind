type Props = {
  img: string,
  name: string,
  desc: string,
}
export default function Card({ img, name, desc }: Props) {
  return (
    <div className="flex flex-col md:flex-row  p-4 rounded-x1 gap-4 bg-smokewhite">
      <img src={img} alt={name} className="w-full md:w-48 h-48 object-cover rounded-lg" />
      <div className="flex flex-col justify-between">
        <div>
          <h2 className="text-2x1 font-bold text-grey-500 ">{name}</h2>
          <p className="mt-2 text-gray-600">{desc}</p>
        </div>
        <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg">More</button>
      </div>
    </div>
  )
}