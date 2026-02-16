export async function sam(sam, text) {
    const command = cmd.replace(prefix, '').trim().split(/ +/).shift().toLowerCase()
    const args = cmd.trim().split(/ +/).slice(1)
    switch (command) {
        case '':
            // 
            break;

        case 'toviewonce': {
            if (!quoted) return reply(`Reply Image/Video`)
            if (/image/.test(mime)) {
                anuan = await Maria.downloadAndSaveMediaMessage(quoted)
                Maria.sendMessage(m.chat, {
                    image: {
                        url: anuan
                    },
                    caption: `Here you go!`,
                    fileLength: "999",
                    viewOnce: true
                }, {
                    quoted: m
                })
            } else if (/video/.test(mime)) {
                anuanuan = await Maria.downloadAndSaveMediaMessage(quoted)
                Maria.sendMessage(m.chat, {
                    video: {
                        url: anuanuan
                    },
                    caption: `Here you go!`,
                    fileLength: "99999999",
                    viewOnce: true
                }, {
                    quoted: m
                })
            }
        }
    
        default:
            break;
    }
}