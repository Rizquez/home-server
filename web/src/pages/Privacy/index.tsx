import { useNavigate } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Button from "@/components/Button";
import { paths } from "@/routes/paths";

export default function Privacy() {
  const navigate = useNavigate();

  return (
    <>
      <div className="mb-10">
        <p className="mb-4 text-xs font-bold tracking-widest text-primary">
          LEGAL
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Privacy policy
        </h1>

        <p className="mt-3 text-sm text-muted-secondary">
          Last updated: December 6, 2026
        </p>
      </div>

      <article className="space-y-8 text-sm leading-relaxed text-muted">
        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            1. About this website
          </h2>

          <p>
            Home server is a personal, non-commercial website designed to
            provide a central access point to personal and family applications.
          </p>

          <p>
            This website does not require user registration, display
            advertising, sell products, offer paid services or serve any
            commercial or professional purpose.
          </p>

          <p>
            This privacy policy applies exclusively to portal.pekafamily.com and
            does not cover the applications or external websites accessible
            through it.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            2. Data controller
          </h2>

          <p>
            This website is operated by a private individual for personal and
            family purposes, without any commercial or professional activity.
          </p>

          <p>
            The person responsible for the operation of this website and the
            processing of personal data described in this policy is:
          </p>

          <div className="rounded-xl border border-border bg-surface-secondary p-5">
            <p className="font-medium text-foreground">
              Pedro Jose Rizquez Alicano
            </p>

            <p>Spain</p>

            <a
              href="mailto:privacy@pekafamily.com"
              className="break-all text-primary hover:underline"
            >
              privacy@pekafamily.com
            </a>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            3. Personal data processed
          </h2>

          <p>
            This website does not contain registration forms, contact forms or a
            user account system.
          </p>

          <p>
            However, when you access the website, its infrastructure providers
            may automatically process technical information associated with your
            connection, including:
          </p>

          <ul className="list-disc space-y-1 pl-5">
            <li>IP address.</li>
            <li>Browser and operating system information.</li>
            <li>Device type and user agent.</li>
            <li>
              Approximate geographical location derived from IP addresses.
            </li>
            <li>Requested URLs and HTTP request information.</li>
            <li>Request timestamps and response status codes.</li>
            <li>Network, security and diagnostic information.</li>
          </ul>

          <p>
            This information is generated as part of the technical operation of
            the website and its supporting infrastructure. Certain technical
            information is necessary to establish connections and deliver
            website content.
          </p>

          <p>
            If you contact the website operator by email, your email address,
            message content and any information you voluntarily provide will
            also be processed.
          </p>

          <p>
            Providing information by email is voluntary. However, insufficient
            information may prevent the website operator from responding to or
            resolving your enquiry.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            4. Purposes and legal basis
          </h2>

          <p>
            Where Regulation (EU) 2016/679, the General Data Protection
            Regulation (GDPR), applies, personal data is processed for the
            following purposes:
          </p>

          <ul className="list-disc space-y-2 pl-5">
            <li>Delivering website content and ensuring availability.</li>
            <li>Maintaining infrastructure security and integrity.</li>
            <li>Detecting and preventing malicious or abusive requests.</li>
            <li>Diagnosing technical errors and network incidents.</li>
            <li>Responding to enquiries and communications.</li>
          </ul>

          <p>
            The legal basis for these activities is the legitimate interest in
            operating a secure and reliable website and responding to
            communications, pursuant to Article 6(1)(f) of the GDPR.
          </p>

          <p>
            Where processing is necessary to comply with an applicable legal
            obligation, including the handling of legally recognised data
            protection rights, the legal basis is Article 6(1)(c) of the GDPR.
          </p>

          <p>
            Technical traffic information is consulted exclusively for
            operational, diagnostic and security purposes. It is not used by the
            website operator to analyse individual visitor behaviour, create
            user profiles or conduct marketing activities.
          </p>

          <p>
            The website operator does not sell personal data or use it for
            advertising or commercial purposes.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            5. Infrastructure and service providers
          </h2>

          <p>
            The website relies on third-party infrastructure and communication
            providers to deliver its content, maintain availability, protect its
            services and receive communications.
          </p>

          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-surface-secondary p-5">
              <h3 className="font-bold text-foreground">Cloudflare</h3>

              <p className="mt-2">
                DNS management, content delivery, network security, technical
                traffic monitoring, network error reporting and email routing.
              </p>

              <a
                href="https://www.cloudflare.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-primary hover:underline"
              >
                Privacy policy
              </a>
            </div>

            <div className="rounded-xl border border-border bg-surface-secondary p-5">
              <h3 className="font-bold text-foreground">Netlify</h3>

              <p className="mt-2">
                Website hosting, content delivery and infrastructure operation.
              </p>

              <a
                href="https://www.netlify.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-primary hover:underline"
              >
                Privacy policy
              </a>
            </div>

            <div className="rounded-xl border border-border bg-surface-secondary p-5">
              <h3 className="font-bold text-foreground">Google</h3>

              <p className="mt-2">
                Gmail services used to receive, store and respond to email
                communications addressed to the website operator.
              </p>

              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-primary hover:underline"
              >
                Privacy policy
              </a>
            </div>
          </div>

          <p>
            These providers may process personal data as necessary to deliver
            their respective services. Their roles and responsibilities depend
            on the specific processing activity.
          </p>

          <p>
            Access to the website's administration panels and privacy-related
            email communications is restricted to the website operator.
          </p>

          <p>
            The website operator does not voluntarily disclose visitor
            information to unrelated third parties. Personal data may
            nevertheless be disclosed where required by applicable law or a
            legally binding request from a competent authority.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            6. International data transfers
          </h2>

          <p>
            Infrastructure and communication providers operate internationally
            and may process personal data outside the European Economic Area
            (EEA), including in the United States.
          </p>

          <p>
            Cloudflare, Google and Netlify describe the EU-US Data Privacy
            Framework among their international data transfer mechanisms.
            Transfers covered by an applicable certification may rely on the
            corresponding European Commission adequacy decision.
          </p>

          <p>
            Where the GDPR applies and an adequacy decision does not cover the
            transfer, other applicable safeguards are required, such as the
            European Commission's Standard Contractual Clauses.
          </p>

          <p>
            Information about the safeguards applicable to these transfers,
            including how to obtain a copy where appropriate, may be requested
            using the privacy contact address provided in this policy.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            7. Data retention
          </h2>

          <p>
            Personal data is retained only for as long as necessary to fulfil
            the purposes for which it is processed, subject to applicable legal
            obligations.
          </p>

          <h3 className="pt-2 font-bold text-foreground">
            Technical traffic and security information
          </h3>

          <p>
            Technical traffic and security information is retained within the
            infrastructure providers' systems according to the retention periods
            applicable to their respective services.
          </p>

          <p>
            Cloudflare documents retention periods of at least 31 days for
            certain HTTP analytics datasets and 31 days for certain security
            analytics and event datasets. These periods do not necessarily apply
            to all technical information processed by Cloudflare.
          </p>

          <p>
            The website operator does not routinely export, download or maintain
            independent copies of visitor traffic logs.
          </p>

          <h3 className="pt-2 font-bold text-foreground">
            Email communications
          </h3>

          <p>
            General email communications are retained for six months following
            the resolution of the enquiry, unless further retention is necessary
            to comply with legal obligations or establish, exercise or defend
            legal claims.
          </p>

          <h3 className="pt-2 font-bold text-foreground">
            Data protection requests
          </h3>

          <p>
            Records relating to data protection requests are retained only for
            as long as necessary to manage the request, demonstrate compliance
            and address applicable legal responsibilities.
          </p>

          <h3 className="pt-2 font-bold text-foreground">Security incidents</h3>

          <p>
            Information relating to security incidents is retained only for as
            long as necessary to investigate, resolve and document the incident,
            comply with applicable legal obligations or establish, exercise or
            defend legal claims.
          </p>

          <p>
            The website does not maintain its own visitor database or user
            account database.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            8. Cookies and browser storage
          </h2>

          <p>
            Home server does not intentionally create its own cookies. Browser
            storage may be used for navigation functionality, such as restoring
            the scroll position.
          </p>

          <p>
            The website does not use advertising cookies, marketing trackers or
            dedicated real user monitoring analytics.
          </p>

          <h3 className="pt-2 font-bold text-foreground">Security cookies</h3>

          <p>
            Cloudflare may use technical cookies when necessary to provide
            security mechanisms, verify requests and protect the website against
            malicious traffic.
          </p>

          <p>
            These cookies may include cf_clearance and cookies associated with
            security challenges. Their presence depends on the security
            mechanisms applied to individual requests.
          </p>

          <p>
            Further information about the purpose, behaviour and duration of
            these cookies is available in Cloudflare's official documentation.
          </p>

          <a
            href="https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-primary hover:underline"
          >
            Cloudflare cookie documentation
          </a>

          <h3 className="pt-2 font-bold text-foreground">
            Cookies from related applications
          </h3>

          <p>
            Other applications hosted under pekafamily.com may use
            authentication cookies provided by Clerk.
          </p>

          <p>
            Due to their domain scope, cookies associated with those
            applications may be included in HTTP requests made to this website
            after visiting or authenticating with those applications.
          </p>

          <p>Cookies observed in this context include:</p>

          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="font-medium text-foreground">__client_uat:</span>{" "}
              Used by Clerk to help determine the state and validity of an
              authentication session.
            </li>

            <li>
              <span className="font-medium text-foreground">
                __client_uat variants:
              </span>{" "}
              Additional cookies associated with Clerk's authentication
              infrastructure.
            </li>

            <li>
              <span className="font-medium text-foreground">
                __clerk_handshake:
              </span>{" "}
              A non-persistent cookie used in Clerk's internal authentication
              handshake process.
            </li>
          </ul>

          <p>
            Home server does not create or use these cookies for authentication,
            personalisation or tracking. Their presence results from the
            authentication configuration and cookie domain scope of the related
            applications.
          </p>

          <p>
            These cookies may nevertheless be transmitted to the infrastructure
            serving this website as part of incoming HTTP requests.
          </p>

          <p>
            Further information about authentication cookies and their
            processing is available in Clerk's documentation and privacy policy.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://clerk.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Clerk documentation
            </a>

            <a
              href="https://clerk.com/legal/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Clerk privacy policy
            </a>
          </div>

          <h3 className="pt-2 font-bold text-foreground">
            Network error reporting
          </h3>

          <p>
            Cloudflare's Network Error Logging (NEL) mechanism may instruct
            compatible browsers to report network errors to Cloudflare for
            diagnostic and reliability purposes.
          </p>

          <p>
            This mechanism is used for technical diagnostics rather than
            advertising or marketing. It is distinct from the website's use of
            cookies, local storage and session storage.
          </p>

          <h3 className="pt-2 font-bold text-foreground">Managing cookies</h3>

          <p>
            You can manage, block or delete cookies through your browser
            settings.
          </p>

          <p>
            Disabling technical cookies may affect security mechanisms or
            authentication features in related applications.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">9. Your rights</h2>

          <p>
            Where applicable under data protection legislation, you have the
            right to:
          </p>

          <ul className="list-disc space-y-2 pl-5">
            <li>
              <span className="font-medium text-foreground">Access:</span>{" "}
              Obtain confirmation as to whether your personal data is being
              processed and request access to it.
            </li>

            <li>
              <span className="font-medium text-foreground">
                Rectification:
              </span>{" "}
              Request the correction of inaccurate or incomplete personal data.
            </li>

            <li>
              <span className="font-medium text-foreground">Erasure:</span>{" "}
              Request the deletion of your personal data where legally
              applicable.
            </li>

            <li>
              <span className="font-medium text-foreground">Restriction:</span>{" "}
              Request the restriction of processing under the conditions
              established by applicable law.
            </li>

            <li>
              <span className="font-medium text-foreground">Objection:</span>{" "}
              Object, on grounds relating to your particular situation, to
              processing based on legitimate interests.
            </li>

            <li>
              <span className="font-medium text-foreground">
                Data portability:
              </span>{" "}
              Receive and transfer your personal data where the conditions
              established by Article 20 of the GDPR are met.
            </li>
          </ul>

          <p>
            Requests may be submitted directly to the website operator using the
            following email address:
          </p>

          <a
            href="mailto:privacy@pekafamily.com"
            className="inline-block break-all text-primary hover:underline"
          >
            privacy@pekafamily.com
          </a>

          <p>
            Requests will be handled without undue delay and within one month of
            receipt. This period may be extended by up to two further months
            where necessary, taking into account the complexity and number of
            requests.
          </p>

          <p>
            If an extension is necessary, you will be informed within one month
            of receipt of your request, together with the reasons for the delay.
          </p>

          <p>
            Exercising these rights is generally free of charge, subject to the
            exceptions established by Article 12(5) of the GDPR.
          </p>

          <p>
            Where reasonable doubts exist regarding the identity of the
            requester, additional information necessary to verify their identity
            may be requested.
          </p>

          <p>
            Where the website operator is unable to identify an individual from
            the technical information available, the requester may provide
            additional information to facilitate identification, in accordance
            with Article 11 of the GDPR.
          </p>

          <p>
            You also have the right to lodge a complaint with a competent data
            protection supervisory authority, including the Spanish Data
            Protection Agency (AEPD).
          </p>

          <a
            href="https://www.aepd.es/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-primary hover:underline"
          >
            Spanish Data Protection Agency
          </a>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            10. Data security
          </h2>

          <p>
            The website operator implements technical and organisational
            measures intended to protect personal data and maintain the
            security, integrity and availability of the website.
          </p>

          <p>
            These measures include encrypted HTTPS connections,
            infrastructure-level security mechanisms and restricted access to
            administration panels and privacy-related communications.
          </p>

          <p>
            Suspected security vulnerabilities affecting this website may be
            reported to:
          </p>

          <a
            href="mailto:security@pekafamily.com"
            className="inline-block break-all text-primary hover:underline"
          >
            security@pekafamily.com
          </a>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            11. Automated decision-making
          </h2>

          <p>
            The website operator does not use personal data to make solely
            automated decisions producing legal or similarly significant effects
            on individuals.
          </p>

          <p>
            Infrastructure providers may use automated security mechanisms to
            identify and mitigate potentially malicious requests, including
            restricting or challenging access to the website.
          </p>

          <p>
            If you believe that a security mechanism has incorrectly restricted
            your access, you may contact the website operator for assistance.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            12. External websites and applications
          </h2>

          <p>
            This website contains links to other applications and external
            services, including GitHub.
          </p>

          <p>
            Accessing those services may involve separate processing of personal
            data, authentication mechanisms and cookies.
          </p>

          <p>
            This privacy policy does not govern processing carried out through
            those services, including applications operated under other
            subdomains of pekafamily.com.
          </p>

          <p>
            Users should consult the respective privacy information of those
            applications and services before using them.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-bold text-foreground">
            13. Changes to this policy
          </h2>

          <p>
            This privacy policy may be updated to reflect changes in the
            website, its infrastructure, data processing activities or
            applicable legislation.
          </p>

          <p>
            The date of the latest revision is displayed at the beginning of
            this page.
          </p>
        </section>

        <div className="flex justify-center pt-6">
          <Button onClick={() => navigate(paths.home.href)}>
            <FontAwesomeIcon icon={faArrowLeft} />
            Back to home
          </Button>
        </div>
      </article>
    </>
  );
}
