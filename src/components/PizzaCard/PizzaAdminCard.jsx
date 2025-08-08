import { DeleteOutlined, EditOutlined } from "@ant-design/icons"
import { Card } from "antd"

const { Meta } = Card

export const PizzaAdminCard = ({ img, name }) => {
	return (
		<Card
			style={{ width: 300 }}
			cover={<img width={300} height={300} alt="example" src={img} />}
			actions={[<EditOutlined key="edit" />, <DeleteOutlined key="ellipsis" />]}
		>
			<Meta title={name} description="This is the description" />
		</Card>
	)
}
