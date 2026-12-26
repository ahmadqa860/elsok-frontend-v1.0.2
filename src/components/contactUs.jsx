import React, { Component } from "react";

class ContactUs extends Component {
  state = {};

  render() {
    return (
      <React.Fragment>
        <div className="elsok-hero">
          <div className="container">
            <h1>تواصل معنا</h1>
            <p>نحن هنا لمساعدتك - تواصل معنا لأي استفسار أو دعم</p>
          </div>
        </div>

        <section className="section_padding_100_70">
          <div className="container">
            <div className="row">
              {/* Contact methods */}
              <div className="col-12 col-lg-5 mb-4">
                <div className="elsok-contact-card" style={{ position: "static" }}>
                  <h5 className="mb-4">معلومات التواصل</h5>

                  <div className="elsok-contact-row">
                    <i className="icofont-ui-call"></i>
                    <div>
                      <div style={{ fontWeight: 700 }} dir="ltr">
                        052-2264702
                      </div>
                      <small className="text-muted">الهاتف</small>
                    </div>
                  </div>

                  <div className="elsok-contact-row">
                    <i className="icofont-envelope"></i>
                    <div>
                      <div style={{ fontWeight: 700 }} dir="ltr">
                        elsok.group@gmail.com
                      </div>
                      <small className="text-muted">البريد الإلكتروني</small>
                    </div>
                  </div>

                  <div className="elsok-contact-row">
                    <i className="icofont-location-pin"></i>
                    <div>
                      <div style={{ fontWeight: 700 }}>حيفا</div>
                      <small className="text-muted">العنوان</small>
                    </div>
                  </div>

                  <div className="elsok-contact-row">
                    <i className="icofont-clock-time"></i>
                    <div>
                      <div style={{ fontWeight: 700 }}>الأحد - الخميس</div>
                      <small className="text-muted">أوقات العمل: 9:00 - 18:00</small>
                    </div>
                  </div>
                </div>
              </div>

              {/* About text */}
              <div className="col-12 col-lg-7">
                <div className="elsok-form-card">
                  <h4 className="mb-3">مرحباً بكم في السوق</h4>
                  <p>
                    نحن هنا في موقع السوق - نسعى إلى إنشاء سوق إلكتروني خاص بكل
                    بلد من البلدان العربية. يمكنك من خلال هذا الموقع أن تدخل
                    إلى السوق الإلكتروني الخاص ببلدك، ومن ثـم إضافة إعلانات
                    مبّوبة مجانية، أو تصفّح إعلانات الآخرين من أهل بلدك.
                  </p>
                  <p>
                    تأتي فكرة السوق المفتوح لتوفير سوق إلكتروني يمكن من خلاله
                    ايصال البائع بالمشتري من أهل البلد أو حتى أهل المدينة ذاتها،
                    لعرض وطلب العقارات والخدمات والمنتجات الجديدة والمستعملة.
                  </p>
                  <hr />
                  <h5 className="mb-3">نرجو منكم احترام الموقع</h5>
                  <p className="mb-0">
                    ندعوكم لإدخال محتوى لائق ومفيد - نستفيد ونفيدكم. مع كامل
                    تحياتنا من فريق السوق.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </React.Fragment>
    );
  }
}

export default ContactUs;
