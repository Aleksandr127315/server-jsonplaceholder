import { useEffect, useState } from 'react';
import styles from './App.module.css';

export const App = () => {
	const [users, setUsers] = useState([]);
	const [isLoading, setIsLoading] = useState(false);

	useEffect(() => {
		setIsLoading(true);

		fetch('https://jsonplaceholder.typicode.com/users')
			.then((loadedData) => loadedData.json())
			.then((loadedUsers) => {
				console.log(loadedUsers);
				setUsers(loadedUsers);
			})
			.finally(() => setIsLoading(false));
	}, []);
	return (
		<div className={styles.container}>
			<div className={styles.title}>List of users and brief information</div>
			<div className={styles.app}>
				{isLoading ? (
					<div className={styles.loader}></div>
				) : (
					users.map(({ id, name, email, address, company }) => (
						<div key={id} style={{ border: '1px solid black' }}>
							<div className={styles.name}>{`Name User:${name}`}</div>
							<div className={styles.email}>{`Email Users:${email}`}</div>
							<div
								className={styles.city}
							>{`Living City:${address?.city}`}</div>
							<div
								className={styles.company}
							>{`Name Company:${company?.name}`}</div>
						</div>
					))
				)}
			</div>
		</div>
	);
};
