import { Link } from 'react-router-dom';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import SafeImage from '../common/SafeImage';
import { categories } from '../../data/categories.js';

export default function CategorySectio(){
    return(
        <section className="py-14">
            <container>
                <SectionHeading
                    title="shop by Category"
                    subtitile="Find the perfect piece for every moment"
                >
                    <ul className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-8">
                        {categories.map((Category)=>(
                            <li key={Category.id}>
                                <Link to={`/products?category=${category.slug}`}
                className="group flex flex-col items-center gap-3"
              ></Link>
                            </li>
                        ))}
                    </ul>

                </SectionHeading>
            </container>
        </section>
    );
}