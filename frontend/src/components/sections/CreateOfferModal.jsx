import { useState } from 'react';

export default function CreateOfferModal({ onClose }) {
	const [formData, setFormData] = useState({
		title: '', 
        contract: '', 
        location: '',
		salaryMin: '', 
        salaryMax: '', 
        description: '', 
        skills: ''
	});

	const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

	const handleSubmit = (e) => {
		e.preventDefault();
		console.log('Données offre:', formData);
		onClose();
	};

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
			<div className="bg-white rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
				<div className="flex items-center justify-between p-4 border-b border-gray-200">
					<h2 className="text-lg font-bold">Publier une offre</h2>
					<button onClick={onClose} className="text-gray-400 hover:text-gray-600">✕</button>
				</div>
				<form onSubmit={handleSubmit} className="p-4 space-y-4">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
						<div>
							<label className="block text-sm font-medium mb-1">Titre du poste</label>
							<input type="text" name="title" required onChange={handleChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Développeur Frontend" />
						</div>
						<div>
							<label className="block text-sm font-medium mb-1">Contrat</label>
							<select name="contract" required onChange={handleChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
								<option value="">Sélectionner</option>
								<option value="CDI">CDI</option>
								<option value="CDD">CDD</option>
								<option value="Stage">Stage</option>
								<option value="Alternance">Alternance</option>
							</select>
						</div>
						<div>
							<label className="block text-sm font-medium mb-1">Localisation</label>
							<input type="text" name="location" required onChange={handleChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ex: Paris, Remote" />
						</div>
						<div className="grid grid-cols-2 gap-2">
							<div>
								<label className="block text-sm font-medium mb-1">Salaire Min (€)</label>
								<input type="number" name="salaryMin" onChange={handleChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="30000" />
							</div>
							<div>
								<label className="block text-sm font-medium mb-1">Salaire Max (€)</label>
								<input type="number" name="salaryMax" onChange={handleChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="45000" />
							</div>
						</div>
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">Compétences</label>
						<input type="text" name="skills" onChange={handleChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="React, Node.js, SQL" />
					</div>
					<div>
						<label className="block text-sm font-medium mb-1">Description</label>
						<textarea name="description" required rows="4" onChange={handleChange} className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" placeholder="Détaillez les missions..."></textarea>
					</div>
					<div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
						<button type="button" onClick={onClose} className="px-4 py-2 border rounded-lg hover:bg-gray-50">Annuler</button>
						<button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Publier</button>
					</div>
				</form>
			</div>
		</div>
	);
}
