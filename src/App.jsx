import { useEffect, useState } from "react";
import "./App.css";
import marvelImg from "./assets/marvel.png";

const FALLBACK_CONTACTS = [
    { 
        name: "Tony Stark",
        phone: "(555) 010-0101",
        email: "tony@starkindustries.com"
    },
    { 
        name: "Steve Rogers",
        phone: "(555) 010-0102",
        email: "steve@avengers.com"
    },
    { 
        name: "Natasha Romanoff",
        phone: "(555) 010-0103",
        email: "natasha@shield.gov"
    },
    { 
        name: "Bruce Banner",
        phone: "(555) 010-0104",
        email: "bruce@gamma.lab"
    },
    { 
        name: "Thor Odinson",
        phone: "(555) 010-0105",
        email: "thor@asgard.net"
    },
    { 
        name: "Peter Parker",
        phone: "(555) 010-0106",
        email: "peter@dailybugle.com"
    },
    {
        name: "Wanda Maximoff",
        phone: "(555) 010-0107",
        email: "wanda@sokovia.org"
    },
    { 
        name: "T'Challa",
        phone: "(555) 010-0108",
        email: "tchalla@wakanda.gov"
    },
    { 
        name: "Stephen Strange",
        phone: "(555) 010-0109",
        email: "strange@sanctum.com"
    },
    { 
        name: "Scott Lang",
        phone: "(555) 010-0110",
        email: "scott@pymtech.com"
    },
];

const App = () => {
    const [contacts, setContacts] = useState(() => {
        try {
            const raw = localStorage.getItem("contacts:v1");
            if (raw) return JSON.parse(raw);
        } catch (e) {
            
        }
        return FALLBACK_CONTACTS;
    });

    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [filteredContacts, setFilteredContacts] = useState(contacts);
    const [query, setQuery] = useState("");
    const [form, setForm] = useState({ name: "", phone: "", email: "" });
    const [validation, setValidation] = useState({});

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            setLoading(true);
            setError(null);
            try {
                const res = await fetch("/data/contacts.json");
                if (!res.ok) {
                    throw new Error(`HTTP ${res.status}`);
                }
                const data = await res.json();

                if (!mounted) return;
                try {
                    const raw = localStorage.getItem("contacts:v1");
                    if (raw) {
                        setContacts(JSON.parse(raw));
                    } else if (Array.isArray(data)) {
                        setContacts(data);
                    }
                } catch (e) {
                    if (Array.isArray(data)) setContacts(data);
                }
            } catch (err) {
                if (mounted) {
                    setError(err.message || "Failed to load");
                }
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        };
        load();
        return () => {
            mounted = false;
        };
    }, []);

    useEffect(() => { // bonus: persist to localStorage
        try {
            localStorage.setItem("contacts:v1", JSON.stringify(contacts));
        } catch (e) {

        }
    }, [contacts]);


    const goToNextPage = () => {
        if (currentPage < contacts.length) {
            setCurrentPage(prev => prev + 1);
        }
    };

    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(prev => prev - 1);
        }
    };

    useEffect(() => {
        if (!query) {
            setFilteredContacts(contacts);
            return;
        }
        const q = query.trim().toLowerCase();
        const filtered = contacts.filter((contact) => {
            const name = (contact.name || "").toLowerCase();
            const phone = (contact.phone || "").toLowerCase();
            return name.includes(q) || phone.includes(q);
        });
        setFilteredContacts(filtered);
    }, [contacts, query]);

    useEffect(() => {
        const total = Math.max(1, filteredContacts.length);
        if (currentPage > total) {
            setCurrentPage(total);
        }
    }, [filteredContacts, currentPage]);

    const highlight = (text = "", q = "") => { // bonus: highlights text that matches
        if (!q) {
            return text;
        }
        const idx = text.toLowerCase().indexOf(q.toLowerCase());
        if (idx === -1) {
            return text;
        }
        const before = text.slice(0, idx);
        const match = text.slice(idx, idx + q.length);
        const after = text.slice(idx + q.length);

        return (
            <span>
                {before}
                <mark className="highlight">{match}</mark>
                {after}
            </span>
        );
    };

    const validateForm = (form) => {
        const validationMessages = {};
        if (!form.name || form.name.trim().length < 2) {
            validationMessages.name = "Name must be at least 2 characters";
        }
        if (!form.phone || form.phone.trim().length === 0) {
            validationMessages.phone = "Phone is required";
        }
        if (form.email && !form.email.includes("@")) {
            validationMessages.email = "Email must include '@'";
        }
        return validationMessages;
    };

    function handleSubmit(e) {
        e.preventDefault();
        const validationMessages = validateForm(form);
        setValidation(validationMessages);

        if (Object.keys(validationMessages).length > 0) { // if there are errors, dont add the contact
            return;
        }

        const newContact = {
            id: Date.now(),
            name: form.name.trim(),
            phone: form.phone.trim(),
            email: form.email.trim(),
        };

        setContacts(prev => [newContact, ...prev]);
        setForm({ name: "", phone: "", email: "" });
        setCurrentPage(1);
        setValidation({});
    }

    return (
        <main className="page" data-testid="page-root">
            <header className="page__header">
                <div className="page__header-content">
                    <img src={marvelImg} alt="Phone icon" className="page__phone-img" />
                    <div>
                        <h1 className="page__title">Phonebook Challenge</h1>
                        <p className="page__subtitle">Build a simple contact directory</p>
                    </div>
                </div>
            </header>

            <section className="search" aria-labelledby="search-heading">
                <h2 id="search-heading">Search Contacts</h2>
                <div className="search__controls">
                    <label htmlFor="search-input">Search</label>
                    <input
                        id="search-input"
                        type="search"
                        placeholder="Search by name or phone"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        data-testid="search-input"
                    />
                </div>

                <p className="search__results" data-testid="results-count">
                    Showing {contacts.length}{" "}
                    {contacts.length === 1 ? "result" : "results"}
                    {loading ? " (loading...)" : ""}
                    {error ? ` (error: ${error})` : ""}
                </p>
            </section>

            <section className="contacts" aria-labelledby="contacts-heading">
                <h2 id="contacts-heading">Contacts</h2>

                <div className="contacts__list">
                    <div className="contacts__row">
                        {filteredContacts[currentPage - 1] ? (
                            <div className="contact" data-testid={`contact-${filteredContacts[currentPage - 1].id || currentPage}`}>
                                <h3 className="contact__name">
                                    {highlight(filteredContacts[currentPage - 1].name, query)}
                                </h3>
                                <p className="contact__phone">
                                    {highlight(filteredContacts[currentPage - 1].phone, query)}
                                </p>
                                <p className="contact__email">{filteredContacts[currentPage - 1].email}</p>
                            </div>
                        ) : (
                            <div className="contact contact--empty">No results</div>
                        )}
                    </div>
                    <div className="pagination">
                        <button
                            onClick={goToPreviousPage}
                            disabled={currentPage === 1}
                            className="btn"
                            data-testid="prev-button"
                        >
                            Previous
                        </button>
                        <span className="pagination__info">
                            Page {currentPage} of {Math.max(1, filteredContacts.length)}
                        </span>
                        <button
                            onClick={goToNextPage}
                            disabled={currentPage === Math.max(1, filteredContacts.length)}
                            className="btn"
                            data-testid="next-button"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </section>

            <section className="form" aria-labelledby="form-heading">
                <h2 id="form-heading">Add a Contact</h2>
                <form className="form__body" onSubmit={handleSubmit} noValidate>
                    <div className="field">
                        <label htmlFor="name">Name</label>
                        <input
                            id="name"
                            name="name"
                            value={form.name}
                            placeholder="Enter name"
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                            minLength={2}
                            aria-invalid={validation.name ? "true" : "false"}
                            aria-describedby={validation.name ? "err-name" : undefined}
                        />
                        {validation.name && (
                            <div id="err-name" className="validation-message" role="alert">
                                {validation.name}
                            </div>
                        )}
                    </div>
                    <div className="field">
                        <label htmlFor="phone">Phone</label>
                        <input
                            id="phone"
                            name="phone"
                            inputMode="tel"
                            placeholder="(555) 555-5555"
                            value={form.phone}
                            onChange={(e) =>
                                setForm({ ...form, phone: e.target.value })
                            }
                            required
                            aria-invalid={validation.phone ? "true" : "false"}
                            aria-describedby={validation.phone ? "err-phone" : undefined}
                        />
                        {validation.phone && (
                            <div id="err-phone" className="validation-message" role="alert">
                                {validation.phone}
                            </div>
                        )}
                    </div>
                    <div className="field">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="name@example.com"
                            value={form.email}
                            onChange={(e) =>
                                setForm({ ...form, email: e.target.value })
                            }
                            aria-invalid={validation.email ? "true" : "false"}
                            aria-describedby={validation.email ? "err-email" : undefined}
                        />
                        {validation.email && (
                            <div id="err-email" className="validation-message" role="alert">
                                {validation.email}
                            </div>
                        )}
                    </div>
                    <div className="form__actions">
                        <button className="btn" type="submit" data-testid="btn-add">
                            Add Contact
                        </button>
                    </div>
                </form>
            </section>

            <footer className="page__footer">
                <small>
                    Starter provided. Complete tasks per README and make this page
                    shine.
                </small>
            </footer>
        </main>
    );
};

export default App;
