import yaml from "js-yaml";
export const convertYamltoJson = (yamlstring: string): string => {
  const jsobject = yaml.load(yamlstring);
  const jsonstring = JSON.stringify(jsobject, null, 2);
  return jsonstring;
};

export function convertJsontoYaml<T>(jsonstring: T): string {
  const yamlData = yaml.dump(jsonstring, { noRefs: true, indent: 2 });
  return yamlData;
}
