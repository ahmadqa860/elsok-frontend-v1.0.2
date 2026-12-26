import React, { Component } from "react";
import { Link } from "react-router-dom";
import http from "../services/httpService";
import config from "../config.json";
import listingService, {
  LISTING_TYPES,
  PROPERTY_TYPES,
} from "../services/listingService";
import ListingCard from "./listings/listing-card";

import propertyImg from "../img/bg-img/propertyCategory.jpg";
import slideImg1 from "../img/bg-img/slideImage1.jpeg";
import slideImg2 from "../img/bg-img/slideImage2.jpg";
import slideImg3 from "../img/bg-img/slideImage3.jpg";

const CATEGORY_TILES = [
  {
    label: "شقق",
    sub: "شقق سكنية للبيع والإيجار",
    img: propertyImg,
    params: "property_type=apartment",
  },
  {
    label: "فلل",
    sub: "فلل وبيوت مستقلة",
    img: slideImg1,
    params: "property_type=villa",
  },
  {
    label: "أراضي",
    sub: "أراضي سكنية وتجارية",
    img: slideImg2,
    params: "property_type=land",
  },
  {
    label: "محلات تجارية",
    sub: "محلات ومكاتب للأعمال",
    img: slideImg3,
    params: "property_type=commercial",
  },
];

const FEATURES = [
  {
    icon: "icofont-plus-circle",
    title: "إعلان مجاني",
    text: "انشر إعلانك العقاري مجاناً بدون أي رسوم",
  },
  {
    icon: "icofont-ui-call",
    title: "تواصل مباشر",
    text: "تواصل مع المعلن مباشرة عبر رقم الجوال",
  },
  {
    icon: "icofont-location-pin",
    title: "تغطية كل المدن",
    text: "إعلانات من جميع المدن والمناطق",
  },
  {
    icon: "icofont-search-1",
    title: "بحث متقدم",
    text: "صفِّ الإعلانات حسب السعر، النوع، المدينة والمزيد",
  },
];

const QUICK_CHIPS = [
  { label: "للبيع", params: "listing_type=sale" },
  { label: "للإيجار", params: "listing_type=rent" },
  { label: "شقق", params: "property_type=apartment" },
  { label: "فلل", params: "property_type=villa" },
  { label: "أراضي", params: "property_type=land" },
  { label: "محلات تجارية", params: "property_type=commercial" },
  { label: "مكاتب", params: "property_type=office" },
];

class Home extends Component {
  state = {
    listings: [],
    cities: [],
    search: { q: "", city_id: "", listing_type: "" },
  };

  async componentDidMount() {
    this.fetchData();
  }

  fetchData = async () => {
    try {
      const [listings, citiesRes] = await Promise.all([
        listingService.getListings(),
        http.get(`${config.apiUrl}/cities`),
      ]);
      this.setState({
        listings: (listings || []).slice(0, 8),
        cities: citiesRes.data || [],
      });
    } catch (error) {
      console.error("Error fetching home data:", error);
    }
  };

  handleSearchChange = (e) => {
    this.setState({
      search: { ...this.state.search, [e.target.name]: e.target.value },
    });
  };

  handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    Object.entries(this.state.search).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    this.props.history.push(`/listings?${params.toString()}`);
  };

  render() {
    const { listings, cities, search } = this.state;

    return (
      <React.Fragment>
        {/* Hero */}
        <div className="elsok-home-hero elsok-home-hero--light elsok-home-hero--split">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div className="hero-content">
                  <span className="hero-eyebrow">
                    <i className="icofont-location-pin"></i> السوق العقاري الأول
                  </span>
                  <h1>ابحث عن عقارك المثالي</h1>
                  <p>
                    شقق، فلل، أراضي ومحلات تجارية — كل إعلانات العقارات في مكان
                    واحد، للبيع والإيجار
                  </p>
                  <div className="hero-cta">
                    <Link to="/listings" className="elsok-btn elsok-btn-primary">
                      <i className="icofont-search-1"></i> تصفح الإعلانات
                    </Link>
                    <Link
                      to="/my-listings/new"
                      className="elsok-btn elsok-btn-ghost"
                    >
                      <i className="icofont-plus-circle"></i> أضف إعلانك
                    </Link>
                  </div>
                  <div className="hero-trust">
                    <span>
                      <i className="icofont-check-circled"></i> إعلان مجاني
                    </span>
                    <span>
                      <i className="icofont-ui-call"></i> تواصل مباشر
                    </span>
                    <span>
                      <i className="icofont-shield-alt"></i> آمن وموثوق
                    </span>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="elsok-hero-visual">
                  <div className="hv-main">
                    <img src={propertyImg} alt="عقارات" />
                    <span className="hv-tag">
                      <i className="icofont-star"></i> مختارات السوق
                    </span>
                  </div>
                  <div className="hv-card hv-card-1">
                    <img src={slideImg1} alt="فلل" />
                    <span className="hv-card-label">فلل</span>
                  </div>
                  <div className="hv-card hv-card-2">
                    <img src={slideImg2} alt="أراضي" />
                    <span className="hv-card-label">أراضي</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Search card */}
            <form className="elsok-search-card" onSubmit={this.handleSearchSubmit}>
              <div className="form-group">
                <label>كلمة البحث</label>
                <input
                  type="text"
                  name="q"
                  className="form-control"
                  placeholder="عنوان، حي، وصف..."
                  value={search.q}
                  onChange={this.handleSearchChange}
                />
              </div>
              <div className="form-group">
                <label>المدينة</label>
                <select
                  name="city_id"
                  className="custom-select"
                  value={search.city_id}
                  onChange={this.handleSearchChange}
                >
                  <option value="">كل المدن</option>
                  {cities.map((city) => (
                    <option key={city.id} value={city.id}>
                      {city.arb_name || city.eng_name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>نوع الإعلان</label>
                <select
                  name="listing_type"
                  className="custom-select"
                  value={search.listing_type}
                  onChange={this.handleSearchChange}
                >
                  <option value="">الكل</option>
                  {Object.entries(LISTING_TYPES).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <button type="submit" className="elsok-btn elsok-btn-primary">
                <i className="icofont-search-1"></i> بحث
              </button>
            </form>
          </div>
        </div>

        {/* Stats */}
        <div className="container">
          <div className="elsok-stats">
            <div className="elsok-stat">
              <div className="num">{cities.length}</div>
              <div className="lbl">مدينة</div>
            </div>
            <div className="elsok-stat">
              <div className="num">{Object.keys(PROPERTY_TYPES).length}</div>
              <div className="lbl">نوع عقار</div>
            </div>
            <div className="elsok-stat">
              <div className="num">{Object.keys(LISTING_TYPES).length}</div>
              <div className="lbl">خيارات بيع وإيجار</div>
            </div>
          </div>
        </div>

        {/* Quick chips */}
        <section className="section_padding_50_20">
          <div className="container">
            <div className="d-flex flex-wrap justify-content-center" style={{ gap: 10 }}>
              {QUICK_CHIPS.map((chip) => (
                <Link
                  key={chip.label}
                  to={`/listings?${chip.params}`}
                  className="elsok-chip"
                >
                  {chip.label}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Category tiles */}
        <section className="section_padding_50_20">
          <div className="container">
            <div className="elsok-section-head">
              <h3>تصفح حسب نوع العقار</h3>
            </div>
            <div className="row">
              {CATEGORY_TILES.map((tile) => (
                <div className="col-12 col-sm-6 col-lg-3 mb-4" key={tile.label}>
                  <Link to={`/listings?${tile.params}`} className="elsok-cat-tile d-block">
                    <img src={tile.img} alt={tile.label} />
                    <div className="cat-label">
                      <h6>{tile.label}</h6>
                      <small>{tile.sub}</small>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest listings */}
        <section className="section_padding_100_70">
          <div className="container">
            <div className="elsok-section-head">
              <h3>أحدث الإعلانات</h3>
              <Link to="/listings" className="elsok-btn elsok-btn-ghost">
                عرض الكل <i className="icofont-arrow-left"></i>
              </Link>
            </div>
            {listings.length === 0 ? (
              <div className="elsok-empty">
                <i className="icofont-buildings"></i>
                <h5>لا توجد إعلانات بعد</h5>
                <p className="text-muted">كن أول من ينشر إعلان عقار</p>
                <Link to="/my-listings/new" className="elsok-btn elsok-btn-primary">
                  أضف إعلانك الآن
                </Link>
              </div>
            ) : (
              <div className="row">
                {listings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Features */}
        <section className="section_padding_100_70">
          <div className="container">
            <div className="elsok-section-head">
              <h3>لماذا السوق؟</h3>
            </div>
            <div className="row">
              {FEATURES.map((feature) => (
                <div className="col-12 col-sm-6 col-lg-3 mb-4" key={feature.title}>
                  <div className="elsok-feature">
                    <div className="f-icon">
                      <i className={feature.icon}></i>
                    </div>
                    <div>
                      <h6>{feature.title}</h6>
                      <p>{feature.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA banner */}
        <section className="section_padding_50_20">
          <div className="container">
            <div className="elsok-cta-banner">
              <div>
                <h3>هل تريد بيع أو تأجير عقارك؟</h3>
                <p>
                  انشر إعلانك مجاناً ليصل إلى آلاف المهتمين - أضف الصور والسعر
                  والموقع في دقائق
                </p>
              </div>
              <Link to="/my-listings/new" className="elsok-btn elsok-btn-light">
                <i className="icofont-plus-circle"></i> نشر إعلان مجاني
              </Link>
            </div>
          </div>
        </section>
      </React.Fragment>
    );
  }
}

export default Home;
