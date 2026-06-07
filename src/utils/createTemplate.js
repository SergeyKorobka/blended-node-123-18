import path from 'node:path'
import fs from 'node:fs/promises'
import handlebars from 'handlebars'
export const createTemplate = async (filename, context) => {
    const templatePath = path.resolve(`src/templates/${filename}`);

    const templateSource = await fs.readFile(templatePath, 'UTF-8');

    const template = handlebars.compile(templateSource);

    return template(context);
}
