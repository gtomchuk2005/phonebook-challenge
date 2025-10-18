import { useEffect, useMemo, useState } from "react";
import "./App.css";
import marvelImg from "./assets/marvel.png";

const FALLBACK_CONTACTS = [
    {
        id: 1,
        name: "Tony Stark",
        phone: "(555) 010-0101",
        email: "tony@starkindustries.com",
    },
    {
        id: 2,
        name: "Steve Rogers",
        phone: "(555) 010-0102",
        email: "steve@avengers.com",
    },
    {
        id: 3,
        name: "Natasha Romanoff",
        phone: "(555) 010-0103",
        email: "natasha@shield.gov",
    },
];

const App = () => {
    const [contacts, setContacts] = useState(FALLBACK_CONTACTS);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {}, []);

    const [query, setQuery] = useState("");

    const [form, setForm] = useState({ name: "", phone: "", email: "" });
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
                        <div className="contact" data-testid="contact-1">
                            <h3 className="contact__name">Tony Stark</h3>
                            <p className="contact__phone">(555) 010-0101</p>
                            <p className="contact__email">tony@starkindustries.com</p>
                        </div>
                        <div className="contact" data-testid="contact-2">
                            <h3 className="contact__name">Steve Rogers</h3>
                            <p className="contact__phone">(555) 010-0102</p>
                            <p className="contact__email">steve@avengers.com</p>
                        </div>
                        <div className="contact" data-testid="contact-3">
                            <h3 className="contact__name">Natasha Romanoff</h3>
                            <p className="contact__phone">(555) 010-0103</p>
                            <p className="contact__email">natasha@shield.gov</p>
                        </div>
                    </div>
                    <div className="contacts__row">
                        <div className="contact" data-testid="contact-4">
                            <h3 className="contact__name">Bruce Banner</h3>
                            <p className="contact__phone">(555) 010-0104</p>
                            <p className="contact__email">bruce@gamma.lab</p>
                        </div>
                        <div className="contact" data-testid="contact-5">
                            <h3 className="contact__name">Thor Odinson</h3>
                            <p className="contact__phone">(555) 010-0105</p>
                            <p className="contact__email">thor@asgard.net</p>
                        </div>
                        <div className="contact" data-testid="contact-6">
                            <h3 className="contact__name">Peter Parker</h3>
                            <p className="contact__phone">(555) 010-0106</p>
                            <p className="contact__email">peter@dailybugle.com</p>
                        </div>
                    </div>
                    <div className="contacts__row">
                        <div className="contact" data-testid="contact-7">
                            <h3 className="contact__name">Wanda Maximoff</h3>
                            <p className="contact__phone">(555) 010-0107</p>
                            <p className="contact__email">wanda@sokovia.org</p>
                        </div>
                        <div className="contact" data-testid="contact-8">
                            <h3 className="contact__name">T'Challa</h3>
                            <p className="contact__phone">(555) 010-0108</p>
                            <p className="contact__email">tchalla@wakanda.gov</p>
                        </div>
                        <div className="contact" data-testid="contact-9">
                            <h3 className="contact__name">Stephen Strange</h3>
                            <p className="contact__phone">(555) 010-0109</p>
                            <p className="contact__email">strange@sanctum.com</p>
                        </div>
                    </div>
                    <div className="contacts__row">
                        <div className="contact" data-testid="contact-10">
                            <h3 className="contact__name">Scott Lang</h3>
                            <p className="contact__phone">(555) 010-0110</p>
                            <p className="contact__email">scott@pymtech.com</p>
                        </div>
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
