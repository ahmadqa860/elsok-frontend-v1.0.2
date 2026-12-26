import React, { Component } from "react";
import http from "../../services/httpService";
import config from "../../config.json";
import listingService, {
  LISTING_TYPES,
  PROPERTY_TYPES,
} from "../../services/listingService";
import ListingCard from "./listing-card";
import LoadingPage from "../utils/loadingPage";

const emptyFilters = {
  q: "",
  city_id: "",
  listing_type: "",
  property_type: "",
  min_price: "",
  max_price: "",
  bedrooms: "",
};

class Listings extends Component {
  state = {
    listings: [],
    cities: [],
    filters: { ...emptyFilters },
    loading: true,
  };

  async componentDidMount() {
    const params = new URLSearchParams(this.props.location.search);
    const filters = { ...emptyFilters };
    Object.keys(emptyFilters).forEach((key) => {
      const value = params.get(key);
      if (value) filters[key] = value;
    });
    this.setState({ filters });
    this.fetchCities();
    this.fetchListings(filters);
  }

  fetchCities = async () => {
    try {
      const { data } = await http.get(`${config.apiUrl}/cities`);
      this.setState({ cities: data || [] });
    } catch (error) {
      console.error("Error fetching cities:", error);
    }
  };

  fetchListings = async (filters = this.state.filters) => {
    this.setState({ loading: true });
    try {
      const params = {};
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== "" && value != null) params[key] = value;
      });
      const listings = await listingService.getListings(params);
      this.setState({ listings: listings || [], loading: false });
    } catch (error) {
      console.error("Error fetching listings:", error);
      this.setState({ listings: [], loading: false });
    }
  };

  handleFilterChange = (e) => {
    const filters = { ...this.state.filters, [e.target.name]: e.target.value };
    this.setState({ filters }, this.fetchListings);
  };

  handleSearchSubmit = (e) => {
    e.preventDefault();
    this.fetchListings();
  };

  resetFilters = () => {
    this.setState({ filters: { ...emptyFilters } }, this.fetchListings);
  };

  renderSelect(name, label, options, value) {
    return (
      <div className="form-group">
        <label>{label}</label>
        <select
          name={name}
          className="custom-select"
          value={value}
          onChange={this.handleFilterChange}
        >
          <option value="">الكل</option>
          {Object.entries(options).map(([key, labelText]) => (
            <option key={key} value={key}>
              {labelText}
            </option>
          ))}
        </select>
      </div>
    );
  }

  renderEmpty() {
    return (
      <div className="elsok-empty">
        <i className="icofont-buildings"></i>
        <h5>لا توجد إعلانات مطابقة</h5>
        <p className="text-muted">
          جرّب تعديل خيارات البحث أو إعادة تعيين الفلاتر
        </p>
        <button
          className="elsok-btn elsok-btn-primary"
          onClick={this.resetFilters}
        >
          إعادة تعيين الفلاتر
        </button>
      </div>
    );
  }

  render() {
    const { listings, cities, filters, loading } = this.state;

    return (
      <React.Fragment>
        <div className="elsok-hero">
          <div className="container">
            <h1>العقارات</h1>
            <p>شقق، فيلا، أراضي ومحلات تجارية - للبيع والإيجار</p>
          </div>
        </div>

        <section className="section_padding_100_70">
          <div className="container">
            <div className="row">
              <div className="col-12 col-md-3">
                <div className="elsok-filters">
                  <h5 className="mb-4">تصفية النتائج</h5>
                  <form onSubmit={this.handleSearchSubmit}>
                    <div className="form-group">
                      <label>بحث</label>
                      <input
                        type="text"
                        name="q"
                        className="form-control"
                        placeholder="عنوان، وصف، منطقة..."
                        value={filters.q}
                        onChange={this.handleFilterChange}
                      />
                    </div>

                    <div className="form-group">
                      <label>المدينة</label>
                      <select
                        name="city_id"
                        className="custom-select"
                        value={filters.city_id}
                        onChange={this.handleFilterChange}
                      >
                        <option value="">الكل</option>
                        {cities.map((city) => (
                          <option key={city.id} value={city.id}>
                            {city.arb_name || city.eng_name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {this.renderSelect(
                      "listing_type",
                      "نوع الإعلان",
                      LISTING_TYPES,
                      filters.listing_type
                    )}
                    {this.renderSelect(
                      "property_type",
                      "نوع العقار",
                      PROPERTY_TYPES,
                      filters.property_type
                    )}

                    <div className="form-group">
                      <label>السعر من</label>
                      <input
                        type="number"
                        name="min_price"
                        className="form-control"
                        value={filters.min_price}
                        onChange={this.handleFilterChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>السعر إلى</label>
                      <input
                        type="number"
                        name="max_price"
                        className="form-control"
                        value={filters.max_price}
                        onChange={this.handleFilterChange}
                      />
                    </div>
                    <div className="form-group">
                      <label>غرف النوم (على الأقل)</label>
                      <input
                        type="number"
                        name="bedrooms"
                        className="form-control"
                        value={filters.bedrooms}
                        onChange={this.handleFilterChange}
                      />
                    </div>

                    <button
                      type="submit"
                      className="elsok-btn elsok-btn-primary btn-block"
                    >
                      <i className="icofont-search-1"></i> بحث
                    </button>
                    <button
                      type="button"
                      className="elsok-btn elsok-btn-ghost btn-block mt-2"
                      onClick={this.resetFilters}
                    >
                      إعادة تعيين
                    </button>
                  </form>
                </div>
              </div>

              <div className="col-12 col-md-9">
                <div className="elsok-toolbar">
                  <h3>نتائج البحث</h3>
                  {!loading && (
                    <span className="elsok-count">
                      {listings.length} إعلان
                    </span>
                  )}
                </div>

                {loading && <LoadingPage />}
                {!loading && listings.length === 0 && this.renderEmpty()}
                {!loading && listings.length > 0 && (
                  <div className="row">{listings.map((listing) => (
                    <ListingCard key={listing.id} listing={listing} />
                  ))}</div>
                )}
              </div>
            </div>
          </div>
        </section>
      </React.Fragment>
    );
  }
}

export default Listings;
