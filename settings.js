import { config } from "./config";

export async function Settings(sam, cmd) {
    // updateProfileStatus
    const command = cmd.replace(prefix, '').trim().split(/ +/).shift().toLowerCase()
    const args = cmd.trim().split(/ +/).slice(1)

    switch (command) {
        case 'setbio':     
            sam.updateProfileStatus(`${args}`).catch(_ => _)
            break;
    
        default:
            break;
    }
}