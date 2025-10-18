const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv')
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const MONGO_URI = process.env.MONGO; 

mongoose.connect(MONGO_URI)
    .then(() => console.log("Successfully connected to MongoDB."))
    .catch(err => console.error("MongoDB connection error:", err));



const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: { type: String, required: true, unique: true, trim: true, sparse: true },
    bio: { type: String, default: 'This user is ready to swap skills!' },
    profilePicture: { type: String, default: 'https://placehold.co/400x400/7c3aed/FFFFFF?text=S' },
    createdAt: { type: Date, default: Date.now }
});
const User = mongoose.model('User', userSchema);

const skillSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    offering: { type: String, required: true, default: 'Open to offers' },
    status: { type: String, enum: ['available', 'traded'], default: 'available' },
    createdAt: { type: Date, default: Date.now }
});
const Skill = mongoose.model('Skill', skillSchema);

const offerSchema = new mongoose.Schema({
    fromUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    toUser: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    forSkill: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill', required: true },
    offerSkill: { type: mongoose.Schema.Types.ObjectId, ref: 'Skill' }, 
    message: { type: String },
    status: { type: String, enum: ['pending', 'accepted', 'rejected'], default: 'pending' },
    createdAt: { type: Date, default: Date.now }
});
const Offer = mongoose.model('Offer', offerSchema);



app.post('/api/login', async (req, res) => {
    try {
        const { username } = req.body;
        if (!username) {
            return res.status(400).json({ message: 'Username is required.' });
        }
        let user = await User.findOne({ username: new RegExp(`^${username}$`, 'i') });
        if (!user) {
            user = new User({ username, email: `${username.toLowerCase().replace(/\s+/g, '')}@skillswap.io` });
            await user.save();
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error during login process', error });
    }
});


app.get('/api/skills', async (req, res) => {
    try {
        const skills = await Skill.find({ status: 'available' }).populate('user', 'username profilePicture').sort({ createdAt: -1 });
        res.json(skills);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching skills', error });
    }
});

app.get('/api/dashboard/:userId', async (req, res) => {
    try {
        const { userId } = req.params;
        const userSkills = await Skill.find({ user: userId }).sort({ createdAt: -1 });
        const incomingOffers = await Offer.find({ toUser: userId }).populate('fromUser', 'username').populate('forSkill', 'title').populate('offerSkill', 'title');
        const outgoingOffers = await Offer.find({ fromUser: userId }).populate('toUser', 'username').populate('forSkill', 'title').populate('offerSkill', 'title');
        
        res.json({ userSkills, incomingOffers, outgoingOffers });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching dashboard data', error });
    }
});

app.post('/api/skills', async (req, res) => {
    try {
        const { title, description, category, offering, userId } = req.body;
        const newSkill = new Skill({ user: userId, title, description, category, offering });
        await newSkill.save();
        const populatedSkill = await Skill.findById(newSkill._id).populate('user', 'username profilePicture');
        res.status(201).json(populatedSkill);
    } catch (error) {
        res.status(500).json({ message: 'Error adding skill', error });
    }
});

app.delete('/api/skills/:id/:userId', async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id);
        if (skill.user.toString() !== req.params.userId) {
            return res.status(403).json({ message: 'User not authorized.' });
        }
        await Offer.deleteMany({ $or: [{ forSkill: req.params.id }, { offerSkill: req.params.id }] });
        await Skill.deleteOne({ _id: req.params.id });
        res.json({ message: 'Skill successfully deleted.' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting skill', error });
    }
});


app.post('/api/offers', async (req, res) => {
    try {
        const { fromUser, toUser, forSkill, offerSkill, message } = req.body;
        const newOffer = new Offer({ fromUser, toUser, forSkill, offerSkill, message });
        await newOffer.save();
        res.status(201).json(newOffer);
    } catch(error) {
        res.status(500).json({ message: 'Error creating offer', error });
    }
});

app.put('/api/offers/:id', async (req, res) => {
    try {
        const { status, userId } = req.body;
        const offer = await Offer.findById(req.params.id);

        if (offer.toUser.toString() !== userId) {
            return res.status(403).json({ message: 'User not authorized.' });
        }
        if (offer.status !== 'pending') {
            return res.status(400).json({ message: 'Offer has already been responded to.' });
        }

        offer.status = status;
        await offer.save();

        if (status === 'accepted') {
            await Skill.updateMany({ _id: { $in: [offer.forSkill, offer.offerSkill] } }, { status: 'traded' });
            await Offer.updateMany(
                { _id: { $ne: offer._id }, status: 'pending', $or: [
                    { forSkill: { $in: [offer.forSkill, offer.offerSkill] } },
                    { offerSkill: { $in: [offer.forSkill, offer.offerSkill] } },
                ]},
                { status: 'rejected' }
            );
        }

        res.json(offer);
    } catch(error) {
        res.status(500).json({ message: 'Error responding to offer', error });
    }
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

