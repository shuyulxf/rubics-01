// src/components/CharacterSheet.jsx
import React, { useState } from 'react';

export default function CharacterSheet() {
	const [character, setCharacter] = useState({
		name: '',
		race: '',
		class: '',
		level: 1,
		health: 10,
		armor: 0,
		attributes: {
			strength: 10,
			intelligence: 10,
			charisma: 10,
			dexterity: 10,
			constitution: 10,
			wisdom: 10,
		},
		gear: [],
		spells: [],
	});

	const [gearInput, setGearInput] = useState('');
	const [spellInput, setSpellInput] = useState('');

	const classOptions = ['Fighter', 'Wizard', 'Cleric'];
	const raceOptions = ['Human', 'Dwarf', 'Elf'];
	const classPriorities = {
		Fighter: [
			'strength',
			'dexterity',
			'constitution',
			'intelligence',
			'wisdom',
			'charisma',
		],
		Wizard: [
			'intelligence',
			'constitution',
			'dexterity',
			'charisma',
			'wisdom',
			'strength',
		],
		Cleric: [
			'wisdom',
			'strength',
			'charisma',
			'constitution',
			'intelligence',
			'dexterity',
		],
	};
	const raceBonuses = {
		Human: { strength: 2, wisdom: 1 },
		Dwarf: { constitution: 2, strength: 1 },
		Elf: { intelligence: 2, dexterity: 1 },
	};

	const handleChange = (field, value) => {
		setCharacter({ ...character, [field]: value });
	};

	const handleAttributeChange = (attr, value) => {
		if (!character.class) return;
		const bonus = raceBonuses[character.race]?.[attr] || 0;
		const parsed = parseInt(value, 10);
		const baseValue = Number.isNaN(parsed) ? 0 : Math.max(0, parsed - bonus);
		setCharacter({
			...character,
			attributes: {
				...character.attributes,
				[attr]: baseValue,
			},
		});
	};

	const addItem = (type, item) => {
		if (!item) return;
		setCharacter({
			...character,
			[type]: [...character[type], item],
		});
		type === 'gear' ? setGearInput('') : setSpellInput('');
	};

	const removeItem = (type, index) => {
		const updated = [...character[type]];
		updated.splice(index, 1);
		setCharacter({
			...character,
			[type]: updated,
		});
	};

	const getRaceBonus = (attr) => raceBonuses[character.race]?.[attr] || 0;

	const getBonusTitle = (attr) => {
		if (!character.race) {
			return 'Select a race to see bonuses';
		}
		const bonus = getRaceBonus(attr);
		const label = attr.charAt(0).toUpperCase() + attr.slice(1);
		if (bonus > 0) {
			return `${character.race} bonus: +${bonus} ${label}`;
		}
		return `${character.race} provides no bonus to ${label}`;
	};

	const roll4d6DropLowest = () => {
		const rolls = Array.from(
			{ length: 4 },
			() => Math.floor(Math.random() * 6) + 1,
		);
		rolls.sort((a, b) => a - b);
		return rolls.slice(1).reduce((sum, value) => sum + value, 0);
	};

	const handleAutoRoll = () => {
		if (!character.class) return;
		const priority = classPriorities[character.class];
		const rolls = Array.from({ length: 6 }, roll4d6DropLowest).sort(
			(a, b) => b - a,
		);
		const updatedAttributes = { ...character.attributes };
		priority.forEach((attr, index) => {
			updatedAttributes[attr] = rolls[index];
		});
		setCharacter({ ...character, attributes: updatedAttributes });
	};

	const inputStyle = {
		width: '100%',
		padding: '6px 2px',
		marginTop: '5px',
		border: 'none',
		borderBottom: '2px solid #000',
		borderRadius: 0,
		backgroundColor: 'transparent',
		fontFamily: "'Kalam', cursive",
		fontSize: '14px',
		color: '#2c1810',
		boxSizing: 'border-box',
	};

	const selectStyle = {
		...inputStyle,
		appearance: 'none',
		WebkitAppearance: 'none',
		MozAppearance: 'none',
	};

	const buttonStyle = {
		padding: '6px 12px',
		backgroundColor: '#d4af37',
		color: '#2c1810',
		border: 'none',
		borderRadius: '5px',
		cursor: 'pointer',
		fontFamily: "'Kalam', cursive",
		fontWeight: '700',
		fontSize: '12px',
		transition: 'background-color 0.2s',
	};

	return (
		<div
			style={{
				position: 'fixed',
				top: 0,
				left: 0,
				right: 0,
				bottom: 0,
				padding: '20px',
				backgroundColor: '#f4e4bc',
				fontFamily: "'Kalam', cursive",
				color: '#2c1810',
				overflow: 'auto',
				boxSizing: 'border-box',
			}}
		>
			<link
				href="https://fonts.googleapis.com/css2?family=Kalam:wght@400;700&display=swap"
				rel="stylesheet"
			/>

			<h1
				style={{
					textAlign: 'center',
					marginBottom: '30px',
					fontSize: '2.5rem',
					fontWeight: '700',
					textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
				}}
			>
				RPG Character Sheet
			</h1>

			<div
				style={{
					display: 'grid',
					gridTemplateColumns: '1fr 1fr',
					gap: '40px',
					maxWidth: '1200px',
					width: '100%',
					margin: '0 auto',
					overflow: 'hidden',
					boxSizing: 'border-box',
				}}
			>
				{/* Left Column */}
				<div
					style={{
						backgroundColor: 'rgba(255,255,255,0.3)',
						padding: '20px',
						borderRadius: '10px',
						border: '2px solid #d4af37',
						boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
					}}
				>
					<h2
						style={{ borderBottom: '2px solid #d4af37', paddingBottom: '10px' }}
					>
						Character Info
					</h2>

					<div style={{ marginBottom: '15px' }}>
						<label
							style={{
								display: 'block',
								marginBottom: '5px',
								fontWeight: '700',
							}}
						>
							Name:
							<input
								style={inputStyle}
								value={character.name}
								onChange={(e) => handleChange('name', e.target.value)}
							/>
						</label>
					</div>

					<div
						style={{
							display: 'grid',
							gridTemplateColumns: '1fr 1fr',
							gap: '10px',
							marginBottom: '15px',
						}}
					>
						<label style={{ fontWeight: '700' }}>
							Race:
							<select
								style={selectStyle}
								value={character.race}
								onChange={(e) => handleChange('race', e.target.value)}
							>
								<option value="">Select</option>
								{raceOptions.map((option) => (
									<option
										key={option}
										value={option}
									>
										{option}
									</option>
								))}
							</select>
						</label>
						<label style={{ fontWeight: '700' }}>
							Class:
							<select
								style={selectStyle}
								value={character.class}
								onChange={(e) => handleChange('class', e.target.value)}
							>
								<option value="">Select</option>
								{classOptions.map((option) => (
									<option
										key={option}
										value={option}
									>
										{option}
									</option>
								))}
							</select>
						</label>
					</div>

					<div
						style={{
							display: 'grid',
							gridTemplateColumns: '1fr 1fr 1fr',
							gap: '10px',
							marginBottom: '20px',
						}}
					>
						<label style={{ fontWeight: '700' }}>
							Level:
							<input
								style={inputStyle}
								type="number"
								value={character.level}
								onChange={(e) =>
									handleChange('level', parseInt(e.target.value) || 1)
								}
							/>
						</label>
						<label style={{ fontWeight: '700' }}>
							Health:
							<input
								style={inputStyle}
								type="number"
								value={character.health}
								onChange={(e) =>
									handleChange('health', parseInt(e.target.value) || 0)
								}
							/>
						</label>
						<label style={{ fontWeight: '700' }}>
							Armor:
							<input
								style={inputStyle}
								type="number"
								value={character.armor}
								onChange={(e) =>
									handleChange('armor', parseInt(e.target.value) || 0)
								}
							/>
						</label>
					</div>

					<h2
						style={{ borderBottom: '2px solid #d4af37', paddingBottom: '10px' }}
					>
						Attributes
					</h2>
					<div
						style={{
							display: 'flex',
							justifyContent: 'flex-end',
							marginBottom: '10px',
						}}
					>
						<button
							style={buttonStyle}
							onClick={handleAutoRoll}
							disabled={!character.class}
						>
							Auto-Roll Attributes
						</button>
					</div>
					<div
						style={{
							display: 'grid',
							gridTemplateColumns: '1fr 1fr',
							gap: '10px',
						}}
					>
						{Object.keys(character.attributes).map((attr) => (
							<div key={attr}>
								<label
									style={{ fontWeight: '700' }}
									title={getBonusTitle(attr)}
								>
									{attr.charAt(0).toUpperCase() + attr.slice(1)}:
									<input
										style={inputStyle}
										type="number"
										value={character.attributes[attr] + getRaceBonus(attr)}
										onChange={(e) =>
											handleAttributeChange(attr, e.target.value)
										}
										disabled={!character.class}
									/>
								</label>
							</div>
						))}
					</div>
				</div>

				{/* Right Column */}
				<div
					style={{
						backgroundColor: 'rgba(255,255,255,0.3)',
						padding: '20px',
						borderRadius: '10px',
						border: '2px solid #d4af37',
						boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
					}}
				>
					<h2
						style={{ borderBottom: '2px solid #d4af37', paddingBottom: '10px' }}
					>
						Gear
					</h2>
					<ul style={{ listStyle: 'none', padding: '0', marginBottom: '15px' }}>
						{character.gear.map((item, idx) => (
							<li
								key={idx}
								style={{
									backgroundColor: 'rgba(255,255,255,0.5)',
									padding: '8px',
									margin: '5px 0',
									borderRadius: '5px',
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'center',
									wordBreak: 'break-word',
								}}
							>
								{item}
								<button
									style={buttonStyle}
									onClick={() => removeItem('gear', idx)}
								>
									Remove
								</button>
							</li>
						))}
					</ul>
					<div style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
						<input
							style={{ ...inputStyle, flex: '1' }}
							value={gearInput}
							onChange={(e) => setGearInput(e.target.value)}
							placeholder="Add gear"
						/>
						<button
							style={buttonStyle}
							onClick={() => addItem('gear', gearInput)}
						>
							Add
						</button>
					</div>

					<h2
						style={{ borderBottom: '2px solid #d4af37', paddingBottom: '10px' }}
					>
						Spells
					</h2>
					<ul style={{ listStyle: 'none', padding: '0', marginBottom: '15px' }}>
						{character.spells.map((spell, idx) => (
							<li
								key={idx}
								style={{
									backgroundColor: 'rgba(255,255,255,0.5)',
									padding: '8px',
									margin: '5px 0',
									borderRadius: '5px',
									display: 'flex',
									justifyContent: 'space-between',
									alignItems: 'center',
									wordBreak: 'break-word',
								}}
							>
								{spell}
								<button
									style={buttonStyle}
									onClick={() => removeItem('spells', idx)}
								>
									Remove
								</button>
							</li>
						))}
					</ul>
					<div style={{ display: 'flex', gap: '10px' }}>
						<input
							style={{ ...inputStyle, flex: '1' }}
							value={spellInput}
							onChange={(e) => setSpellInput(e.target.value)}
							placeholder="Add spell"
						/>
						<button
							style={buttonStyle}
							onClick={() => addItem('spells', spellInput)}
						>
							Add
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
