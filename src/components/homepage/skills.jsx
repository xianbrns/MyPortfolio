import React from "react";
import { faCode } from "@fortawesome/free-solid-svg-icons";

import Card from "../common/card";

import "./styles/skills.css";

const Skills = () => {
	return (
		<div className="skills">
			<Card
				icon={faCode}
				title="Skills"
				body={
					<div className="skills-body">
						<div className="skill">HTML</div>
						<div className="skill">CSS</div>
						<div className="skill">JAVASCRIPT</div>
						<div className="skill">JAVA</div>
						<div className="skill">PHP</div>
					</div>
				}
			/>
		</div>
	);
};

export default Skills;
