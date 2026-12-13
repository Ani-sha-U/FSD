const express= require('express');
const router = express.Router();

const {getAllContacts, getContact, createContact, editContact, deleteContact}= require('../controllers/contactController.js');

router.get('/',getAllContacts);
router.get('/:id',getContact);
router.post('/',createContact);
router.put('/:id',editContact);
router.delete('/:id',deleteContact);
module.exports = router;