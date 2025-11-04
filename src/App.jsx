import { useEffect, useMemo, useState } from "react";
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
    const [contacts, setContacts] = useState(FALLBACK_CONTACTS);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {}, []);

    const [query, setQuery] = useState("");
    const [form, setForm] = useState({ name: "", phone: "", email: "" });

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
    function handleSubmit(e) {
        e.preventDefault();
        // Add contact submission logic here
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
                        {contacts[currentPage - 1] && (
                            <div className="contact" data-testid={`contact-${currentPage}`}>
                                <h3 className="contact__name">{contacts[currentPage - 1].name}</h3>
                                <p className="contact__phone">{contacts[currentPage - 1].phone}</p>
                                <p className="contact__email">{contacts[currentPage - 1].email}</p>
                            </div>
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
                            Page {currentPage} of {contacts.length}
                        </span>
                        <button 
                            onClick={goToNextPage}
                            disabled={currentPage === contacts.length}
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
                        />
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
                        />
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
                        />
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
