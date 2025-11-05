import styled from "styled-components";
import { ShoppingCartIcon as ShoppingCart } from "../icons";
import { QuantityInput } from "./QuantityInput";
import { Tag } from "./Tag";

const Card = styled.article`
  background: ${({ theme }) => theme.colors.base.card};
  border-radius: 6px 36px;
  padding: 16px;
  text-align: center;
  box-shadow: ${({ theme }) => theme.shadow.card};
  .image {
    margin-block-start: -28px;
    margin-block-end: 12px;
  }
  h3 {
    font-size: 20px;
    margin-block-start: 8px;
  }
  p.desc {
    color: ${({ theme }) => theme.colors.base.label};
    font-size: 14px;
    margin: 8px 0 16px;
  }
  .tags {
    display: flex;
    gap: 6px;
    justify-content: center;
    flex-wrap: wrap;
  }
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-block-start: 16px;
  }
  .price {
    color: ${({ theme }) => theme.colors.base.text};
  }
  .price strong {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-size: 24px;
  }
`;

export interface CoffeeCardProps {
  imageSrc: string;
  name: string;
  description: string;
  tags: string[];
  price: number;
  qty: number;
  onQtyChange: (n: number) => void;
  onAdd: () => void;
}

export function CoffeeCard({
  imageSrc,
  name,
  description,
  tags,
  price,
  qty,
  onQtyChange,
  onAdd,
}: CoffeeCardProps) {
  return (
    <Card>
      <div className="image">
        <img src={imageSrc} alt={name} width={120} height={120} />
      </div>
      <div className="tags">
        {tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
      <h3>{name}</h3>
      <p className="desc">{description}</p>
      <div className="footer">
        <div className="price">
          R$ <strong>{price.toFixed(2)}</strong>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <QuantityInput value={qty} onChange={onQtyChange} size="md" />
          <button
            aria-label="add-to-cart"
            style={{
              border: "none",
              borderRadius: 6,
              width: 38,
              height: 38,
              background: "#8047F8",
              color: "#fff",
            }}
            onClick={onAdd}
          >
            <ShoppingCart weight="fill" />
          </button>
        </div>
      </div>
    </Card>
  );
}
