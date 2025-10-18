import React, { useState, useEffect } from 'react';

const IconBriefcase = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>;
const IconLayoutDashboard = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg>;
const IconPlus = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const IconTrash = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>;
const IconX = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const IconCheck = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>;
const IconArrowRight = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>;
const IconLogOut = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>;
const IconRepeat = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>;
const IconSearch = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconCode = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
const IconPenTool = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path></svg>
const IconMessageSquare = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>


const API_URL = 'http://localhost:5001/api';

const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="xl:grid xl:grid-cols-3 xl:gap-8">
                    <div className="space-y-4">
                        <div className="flex items-center space-x-2">
                           <IconBriefcase className="h-8 w-8 text-indigo-500" />
                           <span className="text-xl font-bold">SkillSwap</span>
                        </div>
                        <p className="text-sm text-gray-300">The modern bartering marketplace for the digital age. Trade your skills, grow your network.</p>
                    </div>
                    <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
                        <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6">Solutions</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Marketing</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Development</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Design</a></li>
                                </ul>
                            </div>
                            <div className="mt-10 md:mt-0">
                                <h3 className="text-sm font-semibold leading-6">Company</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">About</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Blog</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Careers</a></li>
                                </ul>
                            </div>
                        </div>
                         <div className="md:grid md:grid-cols-2 md:gap-8">
                            <div>
                                <h3 className="text-sm font-semibold leading-6">Legal</h3>
                                <ul role="list" className="mt-6 space-y-4">
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Claim</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Privacy</a></li>
                                    <li><a href="#" className="text-sm leading-6 text-gray-300 hover:text-white">Terms</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24">
                    <p className="text-xs leading-5 text-gray-400">&copy; 2024 SkillSwap, Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

const LandingPage = ({ onGetStarted }) => {
    const features = [
        { name: 'Post Your Skills', description: 'Offer your talents to the community. Whether it\'s coding, design, or music, there\'s a place for you.', icon: <IconPlus /> },
        { name: 'Discover & Barter', description: 'Browse a marketplace full of diverse skills. Find what you need and propose a trade.', icon: <IconSearch /> },
        { name: 'Direct Offers', description: 'Initiate trades by offering one of your skills in return. It\'s a direct, person-to-person exchange.', icon: <IconRepeat /> },
        { name: 'Manage Trades', description: 'Keep track of all your incoming and outgoing offers in a simple, organized dashboard.', icon: <IconLayoutDashboard /> },
    ];
    
    const testimonials = [
        { quote: 'I traded my web development skills for professional logo design. It was a seamless experience that saved me hundreds of dollars!', user: 'Alex Johnson', skill: 'Web Developer' },
        { quote: 'As a writer, I needed some help with data analysis. I found a statistician on SkillSwap and we traded services. Incredibly valuable platform.', user: 'Samantha Bee', skill: 'Content Writer' },
        { quote: 'SkillSwap helped me launch my podcast. I traded my audio editing skills for some amazing cover art. The community is fantastic.', user: 'Mike Chen', skill: 'Audio Engineer' },
    ]
    
    return (
        <div className="bg-white">
            <header className="absolute inset-x-0 top-0 z-50">
                <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global"><div className="flex lg:flex-1"><a href="#" className="-m-1.5 p-1.5 flex items-center space-x-2"><IconBriefcase className="h-8 w-8 text-indigo-600" /><span className="text-xl font-bold text-gray-800">SkillSwap</span></a></div><div className="lg:flex lg:flex-1 lg:justify-end"><button onClick={onGetStarted} className="text-sm font-semibold leading-6 text-gray-900">Log in <span aria-hidden="true">&rarr;</span></button></div></nav>
            </header>

            <main className="isolate">
                <div className="relative pt-14"><div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true"><div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-30 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]" style={{ clipPath: 'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)' }}></div></div><div className="py-24 sm:py-32"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="mx-auto max-w-2xl text-center"><h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">Unlock Your Potential Through Bartering</h1><p className="mt-6 text-lg leading-8 text-gray-600">SkillSwap is a modern marketplace where your talents are your currency. Trade what you can do for the skills you need. No money, just pure collaboration.</p><div className="mt-10 flex items-center justify-center gap-x-6"><button onClick={onGetStarted} className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 flex items-center">Get started <IconArrowRight className="ml-2 w-4 h-4" /></button></div></div></div></div></div>

                <div className="mx-auto mt-16 max-w-7xl px-6 sm:mt-20 md:mt-24 lg:px-8"><div className="mx-auto max-w-2xl lg:text-center"><h2 className="text-base font-semibold leading-7 text-indigo-600">How It Works</h2><p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Everything you need to start trading</p></div><div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none"><dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">{features.map((feature) => (<div key={feature.name} className="flex flex-col"><dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900"><div className="bg-indigo-600 text-white rounded-lg p-2">{feature.icon}</div>{feature.name}</dt><dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600"><p className="flex-auto">{feature.description}</p></dd></div>))}</dl></div></div>

                <div className="relative z-10 mt-32 bg-gray-50 py-24 sm:py-32"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="mx-auto max-w-2xl lg:text-center"><h2 className="text-base font-semibold leading-7 text-indigo-600">Testimonials</h2><p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">What our community is saying</p></div><div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">{testimonials.map((testimonial, i) => (<div key={i} className="flex flex-col rounded-lg bg-white p-8 shadow-sm"><blockquote className="text-gray-700 flex-grow"><p>“{testimonial.quote}”</p></blockquote><figcaption className="mt-6 flex items-center gap-x-4"><img className="h-10 w-10 rounded-full bg-gray-50" src={`https://i.pravatar.cc/150?u=${testimonial.user}`} alt="" /><div className="text-sm"><div className="font-semibold text-gray-900">{testimonial.user}</div><div className="text-gray-600">{testimonial.skill}</div></div></figcaption></div>))}</div></div></div>

                <div className="bg-white py-24 sm:py-32"><div className="mx-auto max-w-7xl px-6 lg:px-8"><div className="relative isolate overflow-hidden bg-indigo-600 px-6 py-24 text-center shadow-2xl sm:rounded-3xl sm:px-16"><h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to join the skill economy?</h2><p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-100">Stop paying for services you can trade for. Post your skill today and discover a world of collaborative possibilities.</p><div className="mt-10 flex items-center justify-center gap-x-6"><button onClick={onGetStarted} className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Get started</button></div><svg viewBox="0 0 1024 1024" className="absolute left-1/2 top-1/2 -z-10 h-[64rem] w-[64rem] -translate-x-1/2 [mask-image:radial-gradient(closest-side,white,transparent)]" aria-hidden="true"><circle cx="512" cy="512" r="512" fill="url(#8d958450-c69f-4251-94bc-4e091a323369)" fillOpacity="0.7" /><defs><radialGradient id="8d958450-c69f-4251-94bc-4e091a323369"><stop stopColor="#7775D6" /><stop offset="1" stopColor="#E935C1" /></radialGradient></defs></svg></div></div></div>

            </main>
            <Footer />
        </div>
    );
};


const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center p-4 transition-opacity duration-300">
            <div className="bg-white rounded-lg shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale">
                <div className="flex justify-between items-center p-5 border-b">
                    <h3 className="text-xl font-semibold text-gray-800">{title}</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-800"><IconX /></button>
                </div>
                <div className="p-6">{children}</div>
            </div>
        </div>
    );
};

const SkillForm = ({ onSave, onCancel }) => {
    const [skill, setSkill] = useState({ title: '', description: '', category: '', offering: '' });
    const handleChange = (e) => setSkill(prev => ({ ...prev, [e.target.name]: e.target.value }));
    return (
        <form onSubmit={(e) => { e.preventDefault(); onSave(skill); }} className="space-y-4">
            <input type="text" name="title" placeholder="Skill Title" onChange={handleChange} required className="w-full p-2 border rounded" />
            <input type="text" name="category" placeholder="Category (e.g., Design)" onChange={handleChange} required className="w-full p-2 border rounded" />
            <textarea name="description" placeholder="Describe your skill" onChange={handleChange} required className="w-full p-2 border rounded" rows="3"></textarea>
            <input type="text" name="offering" placeholder="What you want in return" onChange={handleChange} required className="w-full p-2 border rounded" />
            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Cancel</button>
                <button type="submit" className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700">Add Skill</button>
            </div>
        </form>
    );
};

const OfferForm = ({ forSkill, currentUserSkills, onMakeOffer, onCancel }) => {
    const [offer, setOffer] = useState({ offerSkillId: '', message: '' });
    const handleChange = (e) => setOffer(prev => ({ ...prev, [e.target.name]: e.target.value }));
    const availableSkills = currentUserSkills.filter(s => s.status === 'available');

    return (
        <form onSubmit={e => { e.preventDefault(); onMakeOffer(forSkill, offer); }} className="space-y-4">
            <h4 className="font-semibold">You are making an offer for: <span className="text-indigo-600">{forSkill.title}</span></h4>
            <div>
                <label className="block text-sm font-medium text-gray-700">Your Skill to Offer</label>
                <select name="offerSkillId" onChange={handleChange} required className="w-full p-2 border rounded mt-1" defaultValue="">
                    <option value="" disabled>Select a skill</option>
                    {availableSkills.map(s => <option key={s._id} value={s._id}>{s.title}</option>)}
                </select>
                {availableSkills.length === 0 && <p className="text-sm text-red-500 mt-1">You have no available skills to offer. Add one from your dashboard!</p>}
            </div>
            <textarea name="message" placeholder="Add a personal message (optional)" onChange={handleChange} className="w-full p-2 border rounded" rows="3"></textarea>
            <div className="flex justify-end space-x-3 pt-4">
                <button type="button" onClick={onCancel} className="bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300">Cancel</button>
                <button type="submit" disabled={availableSkills.length === 0 || !offer.offerSkillId} className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 disabled:bg-gray-400">Send Offer</button>
            </div>
        </form>
    );
};

const SkillCard = ({ skill, onMakeOfferClick }) => (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:-translate-y-1 transition-transform duration-300">
        <div className="p-6">
            <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">{skill.category}</span>
            <h3 className="text-2xl font-bold text-gray-800 mt-2">{skill.title}</h3>
            <p className="text-gray-600 mt-2 h-20 overflow-hidden text-ellipsis">{skill.description}</p>
            <div className="mt-4 border-t pt-4 flex items-center justify-between">
                <div className="flex items-center">
                    <img className="w-10 h-10 rounded-full mr-4" src={skill.user.profilePicture} alt={skill.user.username} />
                    <div>
                        <p className="font-semibold">{skill.user.username}</p>
                        <p className="text-sm text-gray-500">Wants: {skill.offering}</p>
                    </div>
                </div>
                <button onClick={() => onMakeOfferClick(skill)} className="bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-600">Make Offer</button>
            </div>
        </div>
    </div>
);



function App() {
    const [appState, setAppState] = useState('landing'); 
    const [currentUser, setCurrentUser] = useState(null);
    const [usernameInput, setUsernameInput] = useState("");
    const [emailInput, setEmailInput] = useState("");
    const [page, setPage] = useState('marketplace');
    const [skills, setSkills] = useState([]);
    const [dashboardData, setDashboardData] = useState({ userSkills: [], incomingOffers: [], outgoingOffers: [] });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);
    const [modal, setModal] = useState({ type: null, data: null });

    useEffect(() => {
        const loggedInUser = localStorage.getItem('skillSwapUser');
        if (loggedInUser) {
            const user = JSON.parse(loggedInUser);
            setCurrentUser(user);
            setAppState('app');
        }
    }, []);

    useEffect(() => {
        if (currentUser && appState === 'app') {
            fetchData();
        }
    }, [currentUser, appState]);
    
    const fetchData = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const [skillsRes, dashboardRes] = await Promise.all([
                fetch(`${API_URL}/skills`),
                fetch(`${API_URL}/dashboard/${currentUser._id}`)
            ]);
            if (!skillsRes.ok || !dashboardRes.ok) throw new Error('Failed to fetch data');
            const skillsData = await skillsRes.json();
            const dashData = await dashboardRes.json();
            setSkills(skillsData.filter(skill => skill.user._id !== currentUser._id));
            setDashboardData(dashData);
        } catch (err) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!usernameInput || !emailInput) return;
        setIsLoading(true);
        try {
            const res = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: usernameInput, email: emailInput }),
            });
            if (!res.ok) throw new Error('Login failed');
            const user = await res.json();
            localStorage.setItem('skillSwapUser', JSON.stringify(user)); 
            setCurrentUser(user);
            setAppState('app');
        } catch (err)
 {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleLogout = () => {
        localStorage.removeItem('skillSwapUser'); 
        setCurrentUser(null);
        setAppState('landing');
    };

    const handleAddSkill = async (skillData) => {
        try {
            await fetch(`${API_URL}/skills`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...skillData, userId: currentUser._id }),
            });
            await fetchData();
            setModal({ type: null, data: null });
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteSkill = async (skillId) => {
        if (!window.confirm("Are you sure? This will also remove any related offers.")) return;
        try {
            await fetch(`${API_URL}/skills/${skillId}/${currentUser._id}`, { method: 'DELETE' });
            await fetchData();
        } catch (err) {
            setError(err.message);
        }
    };
    
    const handleMakeOffer = async (forSkill, offerData) => {
        try {
            await fetch(`${API_URL}/offers`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fromUser: currentUser._id, toUser: forSkill.user._id, forSkill: forSkill._id,
                    offerSkill: offerData.offerSkillId, message: offerData.message
                })
            });
            await fetchData();
            setModal({ type: null, data: null });
        } catch (err) {
            setError(err.message);
        }
    };
    
    const handleRespondToOffer = async (offerId, status) => {
         try {
            await fetch(`${API_URL}/offers/${offerId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status, userId: currentUser._id })
            });
            await fetchData();
         } catch(err) {
            setError(err.message);
         }
    };

    // --- RENDER LOGIC ---
    if (appState === 'landing') {
        return <LandingPage onGetStarted={() => setAppState('login')} />;
    }

    if (appState === 'login') {
        return (
            <div className="bg-gray-100 min-h-screen flex items-center justify-center">
                <div className="w-full max-w-sm">
                    <form onSubmit={handleLogin} className="bg-white shadow-2xl rounded-xl px-8 pt-6 pb-8 mb-4">
                        <div className="mb-6 text-center">
                             <IconBriefcase className="mx-auto h-12 w-12 text-indigo-600"/>
                             <h1 className="text-2xl font-bold text-gray-800 mt-2">Welcome to SkillSwap</h1>
                             <p className="text-gray-500">Enter your details to start trading</p>
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">Username</label>
                            <input
                                id="username" type="text" value={usernameInput} onChange={(e) => setUsernameInput(e.target.value)}
                                className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="e.g., Jane Doe"
                                required
                            />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">Email</label>
                            <input
                                id="email" type="email" value={emailInput} onChange={(e) => setEmailInput(e.target.value)}
                                className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                placeholder="e.g., jane.doe@example.com"
                                required
                            />
                        </div>
                        <div className="flex items-center justify-between mt-6">
                            <button
                                type="submit" disabled={isLoading}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline w-full flex items-center justify-center disabled:bg-indigo-400"
                            >
                                {isLoading ? 'Entering...' : 'Enter Marketplace'}
                                {!isLoading && <IconArrowRight className="ml-2 h-5 w-5"/>}
                            </button>
                        </div>
                         <button type="button" onClick={() => setAppState('landing')} className="mt-4 text-center w-full text-sm text-gray-500 hover:text-indigo-600">
                                &larr; Back to Home
                         </button>
                    </form>
                </div>
            </div>
        );
    }
    
    const OfferCard = ({ offer, type }) => {
        const statusColors = { pending: 'bg-yellow-100 text-yellow-800', accepted: 'bg-green-100 text-green-800', rejected: 'bg-red-100 text-red-800' };
        return (
            <div className="bg-white p-4 rounded-lg shadow-sm border">
                <div className="flex justify-between items-start">
                    <div>
                       {type === 'incoming' && <p>From: <span className="font-semibold">{offer.fromUser.username}</span></p>}
                       {type === 'outgoing' && <p>To: <span className="font-semibold">{offer.toUser.username}</span></p>}
                       <p className="text-sm text-gray-600">For your <span className="font-medium text-indigo-600">{offer.forSkill.title}</span>, they offer <span className="font-medium text-indigo-600">{offer.offerSkill.title}</span>.</p>
                    </div>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${statusColors[offer.status]}`}>{offer.status}</span>
                </div>
                {offer.message && <p className="text-sm mt-2 pt-2 border-t text-gray-500 italic">"{offer.message}"</p>}
                {type === 'incoming' && offer.status === 'pending' && (
                    <div className="flex justify-end space-x-2 mt-4">
                        <button onClick={() => handleRespondToOffer(offer._id, 'rejected')} className="p-2 text-red-600 hover:bg-red-100 rounded-full"><IconX /></button>
                        <button onClick={() => handleRespondToOffer(offer._id, 'accepted')} className="p-2 text-green-600 hover:bg-green-100 rounded-full"><IconCheck /></button>
                    </div>
                )}
            </div>
        );
    };

    const renderPage = () => {
        if (isLoading && !skills.length && !dashboardData.userSkills.length) return <div className="text-center p-10">Loading your SkillSwap world...</div>;
        if (error) return <div className="text-center p-10 text-red-500">Error: {error}</div>;

        switch (page) {
            case 'dashboard':
                return (
                    <div>
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-3xl font-bold">My Dashboard</h1>
                             <button onClick={() => setModal({ type: 'addSkill', data: null })} className="flex items-center bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700">
                                <IconPlus /><span className="ml-2">Add Skill</span>
                            </button>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-xl font-semibold mb-4">My Skills ({dashboardData.userSkills.length})</h2>
                                <div className="space-y-3">
                                    {dashboardData.userSkills.map(s => (
                                        <div key={s._id} className={`p-4 rounded-lg shadow-sm border flex justify-between items-center ${s.status === 'traded' ? 'bg-gray-100' : 'bg-white'}`}>
                                            <div><p className="font-semibold">{s.title}</p><p className="text-sm text-gray-500">{s.category}</p></div>
                                             <div>
                                                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${s.status === 'traded' ? 'bg-gray-300 text-gray-800' : 'bg-blue-100 text-blue-800'}`}>{s.status}</span>
                                                {s.status === 'available' && <button onClick={() => handleDeleteSkill(s._id)} className="ml-2 text-red-500 hover:text-red-700"><IconTrash /></button>}
                                             </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h2 className="text-xl font-semibold mb-4">Incoming Offers ({dashboardData.incomingOffers.length})</h2>
                                <div className="space-y-3">{dashboardData.incomingOffers.map(o => <OfferCard key={o._id} offer={o} type="incoming" />)}</div>
                                <h2 className="text-xl font-semibold mb-4 mt-8">Outgoing Offers ({dashboardData.outgoingOffers.length})</h2>
                                <div className="space-y-3">{dashboardData.outgoingOffers.map(o => <OfferCard key={o._id} offer={o} type="outgoing" />)}</div>
                            </div>
                        </div>
                    </div>
                );
            case 'marketplace':
            default:
                return (
                    <div>
                        <h1 className="text-3xl font-bold mb-6">Skill Marketplace</h1>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {skills.map(skill => <SkillCard key={skill._id} skill={skill} onMakeOfferClick={(s) => setModal({ type: 'makeOffer', data: s })}/>)}
                        </div>
                    </div>
                );
        }
    };
    
    return (
        <div className="bg-gray-50 min-h-screen font-sans flex flex-col">
            <header className="bg-white shadow-sm sticky top-0 z-10">
                <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                    <div className="flex items-center space-x-2"><IconBriefcase className="text-indigo-600 h-8 w-8"/><h1 className="text-2xl font-bold text-gray-800">SkillSwap</h1></div>
                    <div className="flex items-center space-x-2">
                         <button onClick={() => setPage('marketplace')} className={`px-4 py-2 rounded-lg font-medium ${page === 'marketplace' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}>Marketplace</button>
                         <button onClick={() => setPage('dashboard')} className={`px-4 py-2 rounded-lg font-medium ${page === 'dashboard' ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600'}`}>Dashboard</button>
                    </div>
                     <div className="flex items-center space-x-4">
                        <span className="text-gray-700 hidden sm:block">Hello, {currentUser.username}</span>
                        <img className="w-10 h-10 rounded-full" src={currentUser.profilePicture} alt={currentUser.username} />
                        <button onClick={handleLogout} className="text-gray-500 hover:text-indigo-600"><IconLogOut /></button>
                    </div>
                </nav>
            </header>
            
            <main className="container mx-auto px-6 py-8 flex-grow">{renderPage()}</main>


            <Modal isOpen={modal.type === 'addSkill'} onClose={() => setModal({ type: null, data: null })} title="Add a New Skill">
                <SkillForm onSave={handleAddSkill} onCancel={() => setModal({ type: null, data: null })} />
            </Modal>
            <Modal isOpen={modal.type === 'makeOffer'} onClose={() => setModal({ type: null, data: null })} title="Make an Offer">
                <OfferForm forSkill={modal.data} currentUserSkills={dashboardData.userSkills} onMakeOffer={handleMakeOffer} onCancel={() => setModal({ type: null, data: null })} />
            </Modal>

            <style>{`
                @keyframes fade-in-scale { from { opacity: 0; transform: scale(.95); } to { opacity: 1; transform: scale(1); } }
                .animate-fade-in-scale { animation: fade-in-scale 0.2s ease-out forwards; }
            `}</style>
        </div>
    );
}

export default App;

