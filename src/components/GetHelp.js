import React, { useState } from 'react';
import {
    Box,
    Typography,
    TextField,
    Button,
    Paper,
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle'; // Import success icon
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection

const GetHelp = () => {
    const navigate = useNavigate();
    const [query, setQuery] = useState('');
    const [faqs] = useState([
        { question: "How do I reset my password?", answer: "You can reset your password by going to the settings page." },
        { question: "How do I update my payment information?", answer: "Update your payment information in the account settings." },
        { question: "What should I do if I encounter an error?", answer: "Please contact our support team for assistance." },
    ]);
    const [openAckDialog, setOpenAckDialog] = useState(false); // State for acknowledgment dialog

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic
        console.log('Query submitted:', query);
        setQuery(''); // Clear the query field

        // Show acknowledgment dialog
        setOpenAckDialog(true);
        
        // Redirect after a short delay
        setTimeout(() => {
            navigate('/dash-one'); // Redirect to dashboard after 2 seconds
        }, 2000);
    };

    const handleCloseAckDialog = () => {
        setOpenAckDialog(false); // Close the acknowledgment dialog
        navigate('/dash-one'); // Navigate back to dashboard if the dialog is closed
    };

    const handleBack = () => {
        navigate(-1); // Go back to the previous page
    };

    return (
        <Box sx={{ p: 3, bgcolor: '#f5f5f5', borderRadius: 2 }}>
            <Typography variant="h4" gutterBottom>
                Get Help
            </Typography>
            <Typography variant="body1" gutterBottom>
                If you have any questions or need assistance, please fill out the form below or check our FAQs.
            </Typography>

            {/* Contact Form */}
            <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                    Contact Us
                </Typography>
                <form onSubmit={handleSubmit}>
                    <TextField
                        fullWidth
                        variant="outlined"
                        label="Your Query"
                        multiline
                        rows={4}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        required
                    />
                    <Button type="submit" variant="contained" color="primary" sx={{ mt: 2 }}>
                        Submit
                    </Button>
                </form>
            </Paper>

            {/* FAQs Section */}
            <Typography variant="h6" gutterBottom>
                Frequently Asked Questions
            </Typography>
            {faqs.map((faq, index) => (
                <Accordion key={index}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                        <Typography>{faq.question}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                        <Typography>{faq.answer}</Typography>
                    </AccordionDetails>
                </Accordion>
            ))}

            {/* Contact Information */}
            <Box sx={{ mt: 3 }}>
                <Typography variant="h6" gutterBottom>
                    Contact Information
                </Typography>
                <Typography variant="body1">Email: support@example.com</Typography>
                <Typography variant="body1">Phone: (123) 456-7890</Typography>
            </Box>

            {/* Acknowledgment Dialog */}
            <Dialog open={openAckDialog} onClose={handleCloseAckDialog} fullWidth>
                <DialogTitle>
                    <Typography variant="h6">
                        <CheckCircleIcon color="success" /> Success
                    </Typography>
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body1">
                        Your query has been submitted successfully!
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseAckDialog} color="primary">Close</Button>
                </DialogActions>
            </Dialog>

            {/* Back Button */}
            <Button variant="outlined" color="secondary" onClick={handleBack} sx={{ mt: 2 }}>
                Back
            </Button>
        </Box>
    );
};

export default GetHelp;
