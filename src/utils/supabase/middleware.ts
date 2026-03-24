import { NextResponse, type NextRequest } from 'next/server'

export async function updateSession(request: NextRequest) {
    // MOCKED MIDDLEWARE BYPASS FOR DEMONSTRATION
    return NextResponse.next({
        request,
    })
}
