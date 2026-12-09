import { Component } from "inferno";

export class CodeOfConduct extends Component<any, any> {
  state = {};

  constructor(props: any, context: any) {
    super(props, context);
  }

  get documentTitle(): string {
    return "Code of Conduct";
  }

  render() {
    return (
      <div className="mx-5">
        <div className="ui " style="margin-top: 1rem;">
          <div className="ui  segment markdown">
            <h1 id="user-content-code-of-conduct">Hexbear Code of Conduct</h1>
            <p>Last updated: November 7, 2025</p>
            <hr />
            <h2 id="user-content-community-statements">Community Statements</h2>
            <p>
                We are committed to providing a friendly, safe and welcoming 
                environment for all, regardless of gender identity and expression,
                sexual orientation, disability, personal appearance, body size, race, 
                ethnicity, age, religion, nationality, or other similar characteristic.
            </p>    
            <hr />
            <h4 id="user-content-palestine">Palestine, and zionism:</h4>
            <p>
                "Israel", the zionist entity, is an explicitly settler-colonial 
                genocidal ethnonationalist project, predicated on the dispossession 
                and murder of the native Palestinians.
            </p>
            <p>
                The primary mode of discrimination within the entity is Jewish 
                supremacy, and it is supported by the global forces of capitalism, 
                imperialism, and white supremacy.
            </p>
            <p>
                To help maintain support domestically and abroad, the entity falsely 
                claims to represent and protect all Jews.
            </p>
            <hr />
            <h4 id="user-content-imperialism">Anti-Imperalism, AES, and Critical Support:</h4>
            <p>
                We generally oppose wars supported by the so-called "west", because 
                they serve to maintain the global hierarchy that keeps countries 
                outside the imperial core weak and easily exploitable.
            </p>
            <p>
                "Critical Support" means that while we may not agree with every policy 
                of a country that is being targeted by the US Empire, we support them in 
                their struggle to remain independent.
            </p>
            <p>
                We do not condemn countries that have achieved Actually Existing 
                Socialism for not 100% matching purist ideals about what "socialism" 
                looks like in theory.  We recognize that socialism is a process, not 
                a destination.
            </p>
            <hr />
            <h4 id="user-content-covid">COVID:</h4>
            <p>
                Considering immunocompromized or otherwise vulnerable comrades 
                expendable is eugenics. Refusing to acknowledge the harm COVID 
                has done and continues to do plays into the hand of fascists. An 
                inability to see who is and has been most harmed by COVID is a 
                failure in basic solidarity and humanity. Most of all, COVID is a 
                working class issue.
            </p>
            <p>
                Don't debate people about masking/vaccines on Hexbear. Anti-vax or 
                anti-mask attitudes are not welcome on Hexbear as the science on this 
                is clear.  Staying aware of and protecting yourself and others from 
                covid is an act of solidarity.
            </p>
            <hr />
            <h4 id="user-content-veganism">Veganism:</h4>
            <p>
                Animal liberation is essential to any socialist movement. Users 
                should not be anti-vegan, although we do not require users to be vegan.
            </p>
            <hr />
            <h2 id="user-content-user-rules">Hexbear User Rules</h2>
            <h4 id="user-content-users">Users:</h4>
            <p>
                A user is anyone who uses Hexbear. This includes everyone who 
                signed up to Hexbear specifically, as well as users with additional 
                permissions. Users with moderator permissions are referred to as mods. 
                Users with administrator permissions are referred to as admins.
            </p>
            <hr />
            <h3 id="user-content-hard-rules">Hard Rules</h3>
            <p>
                Users in violation of these rules shall be permanently banned 
                without appeal. Mods in violation shall be immediately stripped of 
                moderator privileges and permanently banned without appeal. Admin in 
                violation shall be subject to the Hexbear administrator succession plan.
            </p>
            <ol>
                <li>
                    Usernames or posts/comments containing extreme transphobia, 
                    homophobia, sexism, racism, ableism, zionism, anti-veganism, or 
                    trivializing and downplaying COVID. This includes satire or parody 
                    accounts that ironically use bigotry rather than "punch up" to power.
                </li>
                <li>
                    Posting information that could reveal the personal identity of any 
                    user, mod, or admin. Personally identifiable information includes 
                    address, legal name(s), specific current location. Users won't be 
                    banned for naming their home country, state/province, or age but 
                    should consider not doing so.
                </li>
            </ol>
            <hr />
            <h3 id="user-content-hard-rules">Soft(er) Rules</h3>
            <p>
                Users in in violation of these rules shall be subject to the Hexbear 
                moderator escalation plan. Users may appeal moderator actions in c/hexbear.
            </p>
            <ol start="3">
                <li>
                    Do not make yourself or Hexbear a target for law enforcement. No 
                    direct calls to violence, or expressions of violence, towards users, 
                    or specific identifiable living individuals. This applies to specific
                    identifiable organizations as well. Do not post anything illegal
                    under local or international law. Do not encourage others to break 
                    the law. Do not plan or confess to crimes online.
                </li>
                <li>
                    Usernames or posts/comments containing transphobia, homophobia, 
                    sexism, racism, ableism, zionism, anti-veganism, or trivializing 
                    COVID. No self-described or obvious fascists, conservatives, or 
                    reactionaries.
                </li>
                <li>
                    No public or private harassment, insulting, or demeaning of users.
                </li>
                <li>
                    Use content warnings to address problematic content &amp; animal 
                    products.
                </li>
                <li>
                    Respect proper requests for disengagement.
                </li>
                <li>
                    No sectarianism. 
                </li>
                <li>
                    Try to post content in the proper community.
                </li>
                <li>
                    Do not post about an active mental-health or medical crisis.
                </li>
                <li>
                    Mods and Admins are to abide by the Moderation Escalation Plan.
                </li>
                <li>
                    No body shaming or lookism, regardless of the target.
                </li>
                <li>
                    Doctored images, fake social media posts, generated content, 
                    and satire/parody that appears real should be clearly marked as 
                    fake and/or posted in the designated communities.
                </li>
		<li>
		    Also, when engaging with your fellow users please 
                    take the most charitable interpretation and assume good faith.
	        </li>
            </ol>
            <hr />
            <h3 id="user-content-content-warnings">Content Warnings</h3>
            <p>
                A content warning must be placed at the beginning of a post title 
                or directly before the following topics or depictions:
            </p>
            <ul>
                <li>Self-Harm including medically assisted procedures</li>
                <li>Suicide/Suicidal Ideation</li>
                <li>Violence towards humans or animals including corpses or gore. 
                    This includes animal corpses used as food, animal products, 
                    and animal abuse.</li>
                <li>Traumatic societal harms such as Transphobia, Sexism, Gender 
                    Oppression, Fatphobia, Lookism, Sanism, Ableism, Racism, 
                    Ageism and other bigotry.</li>
                <li>Weight, Eating Disorders, Calories, Ableist Slurs, Abortion, 
                    Sexual Assault, Sexual Violence, Police Brutality, Ethnic 
                    Cleansing and Genocide, etc.</li>
                <li>Epilepsy and Flashing Lights</li>
            </ul>
            <p>
                Triggering content should be placed inside a spoiler tag. Post 
                images that depict triggering content should be marked NSFW. 
                Post titles should contain warnings at the beginning. Use 
                established abbreviations where possible.
            </p>
            <p>
                Here is a screenshot of where to find the spoiler button:
            </p>
            <img src="https://hexbear.net/pictrs/image/a43eeab8-0036-4291-a6bb-ee0b896198c2.png"/>
            
            <p>
                Failure to use content warnings properly can result in your post 
                being removed and/or further moderator action.
            </p>
            <hr />
            <h3 id="user-content-tone-indicators">Tone Indicators</h3>
            <p>
                Users should work to introduce the use of tone indicators into 
                their posts and comments. Place tone indicators at the end of the 
                relevant content.
            </p>
            <p>
                There is no punishment for failing to use tone indicators. 
                However it is a helpful practice for neurodivergent comrades 
                and overall communication on the site.
            </p>
            <p>
                Some communities, like the ones that forbid low-quality posts, 
                may enforce the use of tone indicators at the discretion of the 
                respective moderator(s).
            </p>
            <hr />
            <h3 id="user-content-disengage">Use of Disengage</h3>
            <p>
                Any user may disengage from any discussion by posting a two word,
                 and only two word, reply: "I'm Disengaging". Stipulations:
            </p>
            <ul>
                <li>Do not post a lengthy reply and then end it with "I'm 
                disengaging."</li>
                <li>Do not disengage yet continue to reply directly/indirectly to 
                the user or about the user.</li>
                <li>Do not complain when someone properly uses the feature on 
                you.</li>
                <li>Do not try to circumvent these restrictions by vague posting 
                or bringing it up later in another thread.</li>
                <li>Do not retroactively use disengage through editing posts or 
                comments. Abusing disengage, failure to abide a proper 
                disengagement, or circumventing the stipulations can result in 
                moderator action.</li>
            </ul>
            <hr />
            <h3 id="user-content-debate-sectarianism">Debate &amp; Sectarianism</h3>
            <p>
                We don't expect every user to be perfect on every issue, but users 
                should work to meet these community guidelines.
            </p>
            <ul>
                <li>Do not demean or harass others for caring about a topic or 
                details of a topic more than you do.</li>
                <li>Sectarianism is not tolerated.</li>
                <li>Constructive engagement is more important than "dunking".</li>
                <li>Users are allowed to ask good faith questions, however there 
                is little tolerance for debate against the community statements.</li>
                <li>Users must try and take the most charitable interpretation of 
                fellow users.</li>
                <li>Users unwilling to change their minds or accept the community 
                statements will face moderator action.</li>
                <li>Users unwilling to engage others in good faith or who are constantly overly antagonistic will be subject to moderator action.</li>
            </ul>
            <hr />
            <h3 id="user-content-correct-comm">Posting in the Correct Community</h3>
            <p>
                Try not to post content for specific communities outside of the 
                communities created for that content. Here is a non-exhaustive list:
            </p>
            <p><a href="https://www.hexbear.net/c/hexbear">c/hexbear</a>  
                Non-technical suggestions for the site and moderator action appeals. 
                Meta-posting about the site.</p>
            <p><a href="https://www.hexbear.net/c/feedback">c/feedback</a> Technical 
                bugs &amp; suggestions</p>
            <p><a href="https://www.hexbear.net/c/fakenews">c/fakenews</a>  
                Original satirical content, parody,  fake social media posts, or news 
                headlines/articles</p>
            <p><a href="https://www.hexbear.net/c/badposting">c/badposting</a> Low 
                quality humor or memes. Posts centered around low effort topics or 
                self-referential humor. Anything purposefully bad or immature.</p>
            <p><a href="https://www.hexbear.net/c/slop">c/slop</a>  Dunking and 
                criticism of social media posts.</p>
            <p>
                Individual communities often have rules that are more specific or 
                differ from site-wide rules. Posting certain content outside of the 
                intended comm can result in the post being removed.
            </p>
            <hr />
            <h3 id="user-content-mental-medical">Mental-health or Medical Crises</h3>
            <p>
                Users are not equipped to provide care for mental-health crises 
                nor medical emergencies.
            </p>
            <p>
                Users experiencing an active mental health crisis, are encouraged 
                to use local resources and try to contact someone who can properly 
                address your needs. Users having a medical emergency, should contact 
                your local emergency services.
            </p>
            <p>
                Making posts on these issues can be harmful to yourself or other 
                users and may be removed.
            </p>
            <hr />
            <h3 id="user-content-moderation-escalation">Moderation Escalation Guidelines</h3>
            <ol>
                <li>The user will receive their first verbal warning.</li>
                <li>The user will receive their second verbal warning, and may be 
                    banned from the community for 1 day. </li>
                <li>The user will receive their third verbal warning, may be banned 
                    from the community for up to 1 week, and/or banned from the site 
                    for 1 day.</li>
                <li>The user will receive their final verbal warning, may be 
                    permanently banned from the community, and/or banned from the site 
                    for up to 1 week.</li>
                <li>Permanent ban from the site.</li>
            </ol>
            <p>
                Mods are required to maintain the modlog by properly citing the 
                offending rule/guideline for every action, including previous mod 
                actions when appropriate.
            </p>
            <p>
                Failure to document results in the action being reversed to the 
                previous level without prejudice. Continuous failure to document 
                can result in censure.
            </p>
            <p>
                The escalation plan can be expedited in cases of egregious violation. 
                Mods have discretion on locking or removing posts/comments, as 
                long as it's properly documented.
            </p>
            <hr />
            <h3 id="user-content-moderation-appeals">Appeals on Moderation Actions</h3>
            <p>
                Users can appeal moderator actions in 
                <a href="https://www.hexbear.net/c/hexbear">c/hexbear</a>
            </p>
            <p>
                Please provide the link to the original thread or reply (if it 
                hasn't been removed), as well as any communications you received 
                from the moderator.
            </p>
            <p>
                You can also post a screenshot from the modlog. The more context 
                you provide, the easier it will be for someone to action your appeal.
            </p>
            <p>
                Moderators will provide additional communications, modlog 
                entries, and any discussion between moderators in response.
            </p>
            <p>
                An admin will adjudicate the appeal as soon as one is available 
                and lock posts that are resolved.  Intentionally abusing the appeal 
                process will result in a permanent site ban.
            </p>
            <hr />
            <h3 id="user-content-community-moderators">Community Moderators</h3>
            <p>
                Moderators have the ability to remove posts, remove comments, 
                ban users from a community, pin your comments in a post (speak 
                as moderator), pin posts in the community, lock posts in the 
                community, and change the community name &amp; details.
            </p>
            <h4 id="user-content-mod-guidelines">Mod Guidelines:</h4>
            <p>
                Every moderator action that asks for a reason (remove comments/post 
                and banning) must cite the relevant rule and verbal warnings are 
                strongly encouraged.
            </p>
            <p>
                In addition to acting on reports, please 
                actively moderate posts in the community when you have time.
            </p>
            <p>
                Make use of warnings, either as a response or a pinned comment, 
                then remove comments/posts, escalate temp bans (1 day, 3 days, 
                1 week) and in severe cases, permanently ban users.
            </p>
            <p>
                When banning a user the purge/remove content option is to be used 
                for doxxing or extreme images (CSAM, Gore Shock Images, etc.) only.
            </p>
            <p>
                No matter the content, the remove content option is entirely, 
                exclusively, ONLY for doxxing or extreme image and nothing else! 
                Using the "remove content" option inappropriately when banning 
                users will result in revoking of moderator privileges.
            </p>
            <p>
                When you have questions about taking a moderator action please 
                communicate them with your fellow moderators either through 
                Hexbear direct messages or matrix.
            </p>
            <p>
                Do not hesitate to let an admin know about a user who is 
                breaking the Code of Conduct in an egregious manner.
            </p>
            <h4 id="user-content-act-the-part">Act the part:</h4>
            <p>
                Remember that people often assume all posts or comments from 
                moderators are official communication.
            </p>
            <p>
                Your normal, non-distinguished comments carry weight!
            </p>
            <p>
                It is essential that community moderators recognize the weight 
                their moderator privilege holds.
            </p>
            <p>
                When you use your moderator account you are speaking on the 
                site's behalf. What you say and the actions you take impact 
                site culture and health.
            </p>
            <p>
                Be serious, grounded,  disciplined in your community moderation 
                and for any community changes, discussion must be before we 
                implement change!
            </p>
            <hr />
            <h2 id="user-content-final-notes">Final Notes:</h2>
            <p>
                We are a volunteer-run internet forum. We don't have many admins 
                and act off of consensus.
            </p>
            
            <h3 id="user-content-air-bud">"Spirit of the Rules" Principle</h3>
            <p>
                The given rules in the Code of Conduct are not meant to be an 
                exhaustive list of items that trigger moderator action.
            </p>
	    <p>
	        The moderation team interprets rules in order to fulfill their 
		underlying purpose, goals, or the problem that the rule sought
		to solve, rather than relying strictly on a rule's literal
		text.
	    </p>
            <p>
                User posts are subject to removal and users are subject to 
                moderator action outside of the enumerated rules or guidelines.
            </p>
            
          </div>
          <hr />
          <div className="ui " style="margin-top: 1rem;">
            <div className="ui  segment markdown">
              <h2>
                <strong>Security Statement AKA Warrant Canary</strong>
              </h2>
              <p>Last Updated: December 1st, 2026</p>
              <p>
                This warrant canary will be updated periodically. Previous
                versions can be viewed in the page revisions.{" "}
              </p>
              <hr />
              <p>	
                We have not placed any backdoors into our software and have not
                received any requests for doing so.
              </p>
              <ul>
                <li>
                  Since our launch in July 2020, we have received 0 (zero)
                  government requests for information and complied with 0 (zero)
                  government requests for information.
                </li>
                <li>
                  No warrants have ever been served to hexbear.net, or
                  hexbear.net contributors in regards to hexbear.net.
                </li>
                <li>
                  No searches or seizures of any kind have ever been performed
                  on hexbear.net assets.
                </li>
              </ul>
              <p>
                Pay close attention to any modifications to the previous
                paragraph between updates to this statement.{" "}
              </p>
              <hr />
            </div>
          </div>
        </div>
      </div>
    );
  }
}
