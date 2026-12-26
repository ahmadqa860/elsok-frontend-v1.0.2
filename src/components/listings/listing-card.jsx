import React from "react";
import { Link } from "react-router-dom";
import config from "../../config.json";
import {
  listingTypeLabel,
  propertyTypeLabel,
  currencyLabel,
} from "../../services/listingService";

const ListingCard = ({ listing }) => {
  const image =
    listing.images && listing.images.length > 0
      ? listing.images[0].img_src
      : null;
  const imageUrl = image ? `${config.storageUrl}/${image}` : null;
  const cityName = listing.city
    ? listing.city.arb_name || listing.city.eng_name
    : "";

  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3 mb-4">
      <div className="elsok-card">
        <Link to={`/listings/${listing.id}`} className="elsok-card-img">
          {imageUrl ? (
            <img src={imageUrl} alt={listing.title} />
          ) : (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#94a3b8",
              }}
            >
              <i className="icofont-building" style={{ fontSize: 40 }}></i>
            </div>
          )}
          <span
            className={`elsok-badge elsok-badge-${
              listing.listing_type === "rent" ? "rent" : "sale"
            }`}
          >
            {listingTypeLabel(listing.listing_type)}
          </span>
        </Link>

        <div className="elsok-card-body">
          <h6 className="elsok-card-title">
            <Link to={`/listings/${listing.id}`}>{listing.title}</Link>
          </h6>

          <p className="elsok-card-price">
            {listing.price != null
              ? `${Number(listing.price).toLocaleString()} ${currencyLabel(
                  listing.currency
                )}`
              : "السعر عند الطلب"}
          </p>

          <div className="elsok-card-meta">
            <span>
              <i className="icofont-buildings"></i>
              {propertyTypeLabel(listing.property_type)}
            </span>
            {cityName && (
              <span>
                <i className="icofont-location-pin"></i>
                {cityName}
              </span>
            )}
            {listing.bedrooms != null && (
              <span>
                <i className="icofont-bed"></i>
                {listing.bedrooms}
              </span>
            )}
            {listing.bathrooms != null && (
              <span>
                <i className="icofont-bathtub"></i>
                {listing.bathrooms}
              </span>
            )}
            {listing.area_size != null && (
              <span>
                <i className="icofont-map"></i>
                {listing.area_size} م²
              </span>
            )}
          </div>

          <div className="elsok-card-footer">
            <Link to={`/listings/${listing.id}`}>عرض التفاصيل</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
