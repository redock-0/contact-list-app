import * as React from "react";
import ContactsData from "./data/contacts.json";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

import Typography from "@mui/material/Typography";

// extract data from localStorage if have, if not extract from JSON file directy
// Eric: Typically we will put under /types folder or smthing like that, then import for better isolation of code
type ContactDetails = {
    name: string;
    phone: string;
    address: string;
    description: string;
};

// Eric: Typically we will put under /helper/local-storage.ts file or smthing like that, then import for better isolation of code
function getOriginalContacts() {
    /**
     * Eric: Good implementation to ensure that there is a fallback.
     * Naming wise we will usually use camelCase for ContactsData -> contactsData.
     *
     * If you are lazy like me, you can write like these too
     *
     * const savedContacts = localStorage.getItem('contacts') ? JSON.parse(savedContacts) : contactsData
     * return savedContacts as ContactDetails[]
     */
    const savedContacts = localStorage.getItem("contacts");
    if (savedContacts) {
        return JSON.parse(savedContacts) as ContactDetails[];
    }
    return ContactsData as ContactDetails[];
}

/**
 * Eric: Remember to always remove dead code whenever you commit unless you think the code will be used again in the future
 * Most of the time, it will not matter anymore. 
 * But if you are concerned about it, you can always commit a change with it so that you can refer to the older commit history for it.
 */
// function Contacts({name, phone}: {name: string, phone: string}){
//     return (
//         <div>
//             <h2>{name}</h2>
//             <p>{phone}</p>
//             <hr />
//         </div>
//     );
// }

/**
 * Eric: Better way to handle props is having a new interface
 * This will make components with A LOT of props more manageable
 *
 * interface HomePageContactsProps {
 *  name: string;
 *  phone: string;
 * }
 *
 * const HomePageContacts: React.FC<HomePageContactsProps> = ({name, phone}) => { ... }
 *
 */

// repeated chunk for every contact
function HomePageContacts({ name, phone }: { name: string; phone: string }) {
    return (
        // original design of each contact card
        /**
         * Eric: Here is another way to short hand the stuffs here
         * sx={{
         *  border: "1px solid #ddd",
         *  borderRadius: 1, // 1 in MUI = 8px
         *  p: 2, // p = padding in MUI
         *  mt: 1.5 // mt = margin-top in MUI
         *  w: { sm: 300px, md: 450px, lg: 700px } // Mobile-friendly approach, optional
         * }}
         */
        <Box
            sx={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "16px",
                marginTop: "12px",
                width: "300px",
            }}
        >
            <Typography variant="h4">{name}</Typography>
            <Typography variant="body1">{phone}</Typography>
        </Box>
    );
}

// export default function ContactsApp(){
//     const contactDetails = ContactsData as { name:string, phone:string}[];
//     return (
//         contactDetails.map(contact =>
//             <Contacts name = {contact.name} phone = {contact.phone}/>
//         )
//     )
// }

// how the app functions including dialog popup to add and edit contact details
export default function ContactsApp() {
    /**
     * Eric: Typically we prefer to import useState like this
     *
     * import { useState } from React
     *
     * This allows you to directly write useState instead of React.useState
     *
     * You also need not to type <ContactDetails[]>, since the getOriginalContacts only returns a ContactDetails[] type object
     */
    // open useState for existing contacts to set new details
    const [contacts, setContacts] =
        React.useState<ContactDetails[]>(getOriginalContacts);
    const [open, setOpen] = React.useState(false);

    // save contacts to localStorage whenever the contacts changes
    // Eric: Same importing advice like useState
    React.useEffect(() => {
        localStorage.setItem("contacts", JSON.stringify(contacts));
    }, [contacts]);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        // data coming from whatever the user types in the form
        const formData = new FormData(event.currentTarget);
        /**
         * Eric: It is better if you can create the type for formData instead of any
         * This will allow Typescript to catch conversions of type properly
         * Especially helpful when you are dealing with more complex form types or numeric fields
         */
        const formJson = Object.fromEntries((formData as any).entries());

        const newContact: ContactDetails = {
            name: formJson.name,
            phone: formJson.phone,
            address: formJson.address,
            description: formJson.description,
        };

        setContacts((previousContacts) => previousContacts.concat(newContact));

        handleClose();
    };

    return (
        // Eric: When dealing with flexbox, have a look at <Stack></Stack>.
        // If you need something like "12 columns and each item span 3 columns", look into <Grid></Grid>
        <Box
            sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <Typography variant="h2">My Contact List</Typography>

            <Button variant="outlined" onClick={handleClickOpen}>
                Add Contact
            </Button>
            {contacts.map((contact) => (
                <HomePageContacts
                    // Eric: Have a look at this documentation -> https://react.dev/learn/rendering-lists#keeping-list-items-in-order-with-key
                    name={contact.name}
                    phone={contact.phone}
                />
            ))}
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Add Contact</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        please enter the contact details below.
                    </DialogContentText>
                    <form onSubmit={handleSubmit} id="add-contact-form">
                        {/* Eric: You repeated 6 properties and the same component for 3 times
                            Is there perhaps a better way to handle this such that your code is more concise?
                            Hint: Same solution as rendering lists
                        */}
                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="name"
                            name="name"
                            label="Contact Name"
                            type="text"
                            fullWidth
                            variant="standard"
                        />

                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="phone"
                            name="phone"
                            label="Phone Number"
                            type="text"
                            fullWidth
                            variant="standard"
                        />

                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="address"
                            name="address"
                            label="Address"
                            type="text"
                            fullWidth
                            variant="standard"
                        />

                        <TextField
                            autoFocus
                            required
                            margin="dense"
                            id="description"
                            name="description"
                            label="Description"
                            type="text"
                            fullWidth
                            variant="standard"
                        />
                    </form>
                </DialogContent>

                <DialogActions>
                    <Button onClick={handleClose}>Cancel</Button>
                    <Button type="submit" form="add-contact-form">
                        Add
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
